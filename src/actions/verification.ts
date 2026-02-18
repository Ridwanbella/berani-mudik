'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function verifyRegistrant(id: string, status: 'Approved' | 'Rejected', rejectionReason?: string) {
    try {
        // 1. Fetch the registrant and the whole group
        const mainRegistrant = await prisma.registrant.findUnique({
            where: { id }
        });

        if (!mainRegistrant) {
            return { success: false, error: 'Pendaftar tidak ditemukan.' };
        }

        if (mainRegistrant.status !== 'Pending') {
            return { success: false, error: 'Hanya pendaftar dengan status Pending yang dapat diverifikasi.' };
        }

        const primaryId = mainRegistrant.parentId || mainRegistrant.id;

        // Fetch all members in the group (using parentId/id for robustness)
        const groupMembers = await prisma.registrant.findMany({
            where: {
                OR: [
                    { id: primaryId },
                    { parentId: primaryId }
                ]
            }
        });

        const totalPassengers = groupMembers.length;

        // 2. Handle REJECTED flow
        if (status === 'Rejected') {
            const affectedBusId = mainRegistrant.busId;

            await prisma.registrant.updateMany({
                where: {
                    OR: [
                        { id: primaryId },
                        { parentId: primaryId }
                    ]
                },
                data: {
                    status: 'Rejected',
                    busId: null,
                    armadaId: null,
                    seatNumber: null,
                    ticketCode: null,
                    rejectionReason: rejectionReason || 'Data tidak sesuai ketentuan.'
                }
            });

            // 🔄 If they had a bus, potentially free it up
            if (affectedBusId) {
                const bus = await prisma.bus.findUnique({
                    where: { id: affectedBusId },
                    include: {
                        registrants: { where: { status: 'Approved' } }
                    }
                });

                if (bus && bus.status === 'Penuh' && bus.registrants.length < bus.seats) {
                    await prisma.bus.update({
                        where: { id: bus.id },
                        data: { status: 'Aktif' }
                    });
                }

                // Trigger waiting list for this destination
                // (Optional but good: await processWaitingRegistrants(bus.destinationId))
            }

            revalidatePath('/admin/verifikasi');
            revalidatePath('/admin/data-pemudik');
            revalidatePath('/admin/armada');
            return { success: true, message: 'Pendaftaran telah ditolak dengan alasan.' };
        }

        // 3. Handle APPROVED flow (Transactional with extended timeout)
        const result = await prisma.$transaction(async (tx) => {
            // Find destination
            const destination = await tx.destination.findFirst({
                where: { name: mainRegistrant.tujuan }
            });

            if (!destination) {
                throw new Error(`Tujuan "${mainRegistrant.tujuan}" tidak ditemukan.`);
            }

            // 3.1 Try to find bus assigned to the ROUTE first (Priority)
            const registrantValues = await tx.registrant.findUnique({
                where: { id: mainRegistrant.id },
                include: {
                    segments: {
                        include: {
                            route: { include: { bus: true } }
                        }
                    }
                }
            });

            let availableBus = null;
            let buses: any[] = [];

            // Check if route has a specific bus assigned
            const routeBus = registrantValues?.segments[0]?.route?.bus;

            if (routeBus) {
                console.log(`[VERIF] Route has specific bus assigned: ${routeBus.name}`);
                // Use this bus directly
                const busWithCount = await tx.bus.findUnique({
                    where: { id: routeBus.id },
                    include: {
                        _count: {
                            select: { registrants: { where: { status: 'Approved' } } }
                        }
                    }
                });
                if (busWithCount) {
                    buses = [busWithCount];
                }
            } else {
                // Fallback: Find available bus for this destination (Pool)
                buses = await tx.bus.findMany({
                    where: { destinationId: destination.id },
                    include: {
                        _count: {
                            select: { registrants: { where: { status: 'Approved' } } }
                        }
                    }
                });
            }

            console.log(`[VERIF] Destination: ${destination.name} (ID: ${destination.id})`);
            console.log(`[VERIF] Found ${buses.length} buses candidates.`);

            if (buses.length === 0) {
                return {
                    success: false,
                    error: `Tidak ada armada bus yang ditemukan untuk tujuan ${destination.name}. Silakan tambahkan armada terlebih dahulu di menu Armada.`
                };
            }

            // Filter bus that has enough remaining seats
            availableBus = buses.find(bus => {
                const remainingSeats = bus.seats - bus._count.registrants;
                console.log(`[VERIF] Bus ${bus.name} (${bus.nopol}): Seats ${bus.seats}, Used ${bus._count.registrants}, Remaining ${remainingSeats}, Compairing to Needs ${totalPassengers}`);
                return remainingSeats >= totalPassengers;
            });

            // If no bus found, we set status to "Disetujui - Menunggu Armada"
            if (!availableBus) {
                for (const member of groupMembers) {
                    await tx.registrant.update({
                        where: { id: member.id },
                        data: {
                            status: 'Disetujui - Menunggu Armada',
                            bus: { disconnect: true },
                            armada: { disconnect: true },
                            seatNumber: null,
                            ticketCode: null
                        }
                    });
                }
                return {
                    success: true,
                    message: 'Pendaftaran disetujui. Saat ini belum ada bus yang tersedia untuk rombongan ini, pemudik masuk dalam antrean armada.',
                    data: {
                        status: 'Waiting',
                        totalPassengers
                    }
                };
            }

            // Generate Ticket Codes and Seat Numbers for available bus
            const currentBusRegistrants = await tx.registrant.findMany({
                where: {
                    busId: availableBus.id,
                    status: 'Approved'
                }
            });

            const usedSeatNumbers = currentBusRegistrants
                .map(r => parseInt((r as any).seatNumber || '0'))
                .filter(n => n > 0);

            let lastSeat = usedSeatNumbers.length > 0 ? Math.max(...usedSeatNumbers) : 0;

            // Update all members
            for (let i = 0; i < groupMembers.length; i++) {
                const member = groupMembers[i];
                const seatNo = lastSeat + i + 1;
                const ticketCode = `TKT-${availableBus.nopol.replace(/\s/g, '')}-${mainRegistrant.bookingCode}-${seatNo}`;

                await tx.registrant.update({
                    where: { id: member.id },
                    data: {
                        status: 'Approved',
                        bus: { connect: { id: availableBus.id } },
                        armada: availableBus.armadaId ? { connect: { id: availableBus.armadaId } } : undefined,
                        seatNumber: seatNo.toString(),
                        ticketCode: ticketCode,
                        rejectionReason: null
                    }
                });
            }

            // Update bus status if now full
            // Need to fetch latest count within tx or rely on our calculation
            const updatedBus = await tx.bus.findUnique({
                where: { id: availableBus.id },
                include: { _count: { select: { registrants: { where: { status: 'Approved' } } } } }
            });

            if (updatedBus && updatedBus._count.registrants >= updatedBus.seats) {
                await tx.bus.update({
                    where: { id: availableBus.id },
                    data: { status: 'Penuh' }
                });
            }

            // Fetch more details for the ticket return
            const finalBus = await tx.bus.findUnique({
                where: { id: availableBus.id },
                include: {
                    Armada: true,
                    destination: true
                }
            });

            // Fetch trip line stops for the route
            const tripLineStop = await tx.tripLineStop.findFirst({
                where: { destinationId: destination.id },
                include: {
                    tripLine: {
                        include: {
                            stops: {
                                include: { destination: true },
                                orderBy: { stopOrder: 'asc' }
                            }
                        }
                    }
                }
            });

            const routeStops = tripLineStop?.tripLine.stops.map(s => s.destination.name) || [mainRegistrant.tujuan];

            return {
                success: true,
                message: 'Pendaftaran berhasil disetujui dan dialokasikan ke armada.',
                data: {
                    status: 'Approved',
                    busName: finalBus?.name || availableBus.name,
                    nopol: finalBus?.nopol || availableBus.nopol,
                    armada: finalBus?.Armada?.name || '---',
                    terminal: finalBus?.Armada?.terminal || '---',
                    tujuan: finalBus?.destination?.name || mainRegistrant.tujuan,
                    routeStops,
                    bookingCode: mainRegistrant.bookingCode,
                    totalPassengers
                }
            };
        }, {
            maxWait: 10000, // 10 seconds max wait
            timeout: 30000  // 30 seconds timeout
        });

        return result;

    } catch (error: any) {
        console.error("Verification Error:", error);
        return { success: false, error: error.message || 'Gagal melakukan verifikasi.' };
    }
    finally {
        revalidatePath('/admin/verifikasi');
        revalidatePath('/admin/data-pemudik');
        revalidatePath('/admin');
    }
}

export async function revokeVerification(id: string) {
    try {
        const mainRegistrant = await prisma.registrant.findUnique({
            where: { id }
        });

        if (!mainRegistrant) {
            return { success: false, error: 'Pendaftar tidak ditemukan.' };
        }

        const primaryId = mainRegistrant.parentId || mainRegistrant.id;
        const groupMembers = await prisma.registrant.findMany({
            where: {
                OR: [
                    { id: primaryId },
                    { parentId: primaryId }
                ]
            }
        });

        const affectedBusId = mainRegistrant.busId;

        await prisma.registrant.updateMany({
            where: {
                OR: [
                    { id: primaryId },
                    { parentId: primaryId }
                ]
            },
            data: {
                status: 'Pending',
                busId: null,
                armadaId: null,
                seatNumber: null,
                ticketCode: null,
                rejectionReason: null
            }
        });

        if (affectedBusId) {
            const bus = await prisma.bus.findUnique({
                where: { id: affectedBusId },
                include: {
                    _count: {
                        select: { registrants: { where: { status: 'Approved' } } }
                    }
                }
            });

            if (bus && bus.status === 'Penuh' && bus._count.registrants < bus.seats) {
                await prisma.bus.update({
                    where: { id: bus.id },
                    data: { status: 'Aktif' }
                });
            }
        }

        revalidatePath('/admin/verifikasi');
        revalidatePath('/admin/data-pemudik');
        revalidatePath('/admin/armada');
        return { success: true, message: 'Verifikasi dibatalkan, status kembali ke Pending.' };
    } catch (error: any) {
        console.error("Revoke Error:", error);
        return { success: false, error: error.message || 'Gagal membatalkan verifikasi.' };
    }
}
