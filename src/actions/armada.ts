'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

/**
 * ARMADA ACTIONS
 */

export async function getArmadasAdmin() {
    try {
        const armadas = await prisma.armada.findMany({
            include: {
                destination: true,
                _count: {
                    select: { buses: true }
                },
                buses: {
                    include: {
                        _count: {
                            select: {
                                registrants: {
                                    where: { status: 'Approved' }
                                }
                            }
                        }
                    }
                }
            },
            orderBy: { name: 'asc' }
        });
        return armadas;
    } catch (error) {
        console.error("Error getting armadas:", error);
        return [];
    }
}

export async function createArmada(formData: FormData) {
    const name = formData.get('name')?.toString() || '';
    const address = formData.get('address')?.toString() || '';
    const phone = formData.get('phone')?.toString() || '';
    const terminal = formData.get('terminal')?.toString() || '';
    const destinationIdRaw = formData.get('destinationId');
    const destinationId = parseInt(destinationIdRaw?.toString() || '0');
    const status = formData.get('status') === 'true';

    if (!destinationId || isNaN(destinationId)) {
        return { success: false, message: "Destinasi belum dipilih atau tidak valid." };
    }

    try {
        await prisma.armada.create({
            data: {
                name,
                address,
                phone,
                terminal,
                destinationId,
                status
            }
        });
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (error: any) {
        console.error("Error creating armada:", error);
        return { success: false, message: `Gagal membuat armada: ${error.message || 'Unknown error'}` };
    }
}

export async function updateArmada(id: number, formData: FormData) {
    const name = formData.get('name') as string;
    const address = formData.get('address') as string;
    const phone = formData.get('phone') as string;
    const terminal = formData.get('terminal') as string;
    const destinationId = parseInt(formData.get('destinationId') as string);
    const status = formData.get('status') === 'true';

    try {
        await prisma.armada.update({
            where: { id },
            data: {
                name,
                address,
                phone,
                terminal,
                destinationId,
                status
            }
        });
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal update armada." };
    }
}

export async function deleteArmada(id: number) {
    try {
        await prisma.armada.delete({ where: { id } });
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal menghapus armada. Pastikan tidak ada bus yang terikat." };
    }
}

/**
 * BUS ACTIONS
 */

export async function createBus(formData: FormData) {
    const name = formData.get('name') as string;
    const nopol = formData.get('nopol') as string;
    const seats = parseInt(formData.get('seats') as string);
    const armadaId = parseInt(formData.get('armadaId') as string);

    try {
        // Validation: Capacities check?
        const armada = await prisma.armada.findUnique({
            where: { id: armadaId },
            include: { destination: true }
        });

        if (!armada) return { success: false, message: "Armada tidak ditemukan." };

        const bus = await prisma.bus.create({
            data: {
                name,
                nopol,
                seats,
                armadaId,
                destinationId: armada.destinationId,
                status: 'Aktif'
            }
        });

        // 🔄 TRIGGER ALGORITHM: Process waiting registrants
        await processWaitingRegistrants(armada.destinationId);

        revalidatePath('/admin/armada');
        return { success: true };
    } catch (error) {
        console.error("Error creating bus:", error);
        return { success: false, message: "Gagal membuat bus. Pastikan No. Plat unik." };
    }
}

export async function updateBus(id: number, formData: FormData) {
    const name = formData.get('name') as string;
    const nopol = formData.get('nopol') as string;
    const seats = parseInt(formData.get('seats') as string);
    const status = formData.get('status') as string;

    try {
        await prisma.bus.update({
            where: { id },
            data: {
                name,
                nopol,
                seats,
                status
            }
        });
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal update bus." };
    }
}

export async function deleteBus(id: number) {
    try {
        await prisma.bus.delete({ where: { id } });
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal menghapus bus. Mungkin masih ada pendaftar." };
    }
}

/**
 * 📊 ALGORITHM: SEAT ALLOCATION FOR WAITING LIST
 */
async function processWaitingRegistrants(destinationId: number) {
    // 1. Get all registrants with status "Disetujui - Menunggu Armada" for this destination
    const destination = await prisma.destination.findUnique({ where: { id: destinationId } });
    if (!destination) return;

    const waitingGroups = await prisma.registrant.findMany({
        where: {
            tujuan: destination.name,
            status: "Disetujui - Menunggu Armada",
            parentId: null // Main registrants only to handle as groups
        },
        orderBy: { createdAt: 'asc' } // FIFO for waiting list
    });

    for (const main of waitingGroups) {
        // Try to allocate this group
        const groupMembers = await prisma.registrant.findMany({
            where: {
                OR: [
                    { id: main.id },
                    { parentId: main.id }
                ]
            }
        });

        const totalPassengers = groupMembers.length;

        // Find available bus
        const buses = await prisma.bus.findMany({
            where: {
                destinationId,
                status: 'Aktif'
            },
            include: {
                registrants: {
                    where: { status: 'Approved' }
                }
            }
        });

        // Sort by largest remaining seats
        const availableBus = buses
            .map(bus => ({
                ...bus,
                remaining: bus.seats - bus.registrants.length
            }))
            .filter(bus => bus.remaining >= totalPassengers)
            .sort((a, b) => b.remaining - a.remaining)[0];

        if (availableBus) {
            // Found a bus! Assign.
            const currentBusRegistrants = await prisma.registrant.findMany({
                where: {
                    busId: availableBus.id,
                    status: 'Approved'
                }
            });

            const usedSeatNumbers = currentBusRegistrants
                .map(r => parseInt((r as any).seatNumber || '0'))
                .filter(n => n > 0);

            let lastSeat = usedSeatNumbers.length > 0 ? Math.max(...usedSeatNumbers) : 0;

            for (let i = 0; i < groupMembers.length; i++) {
                const member = groupMembers[i];
                const seatNo = lastSeat + i + 1;
                const ticketCode = `TKT-${availableBus.nopol.replace(/\s/g, '')}-${main.bookingCode}-${seatNo}`;

                await prisma.registrant.update({
                    where: { id: member.id },
                    data: {
                        status: 'Approved',
                        busId: availableBus.id,
                        seatNumber: seatNo.toString(),
                        ticketCode: ticketCode
                    }
                });
            }

            // Update bus status if full
            const finalCount = availableBus.registrants.length + totalPassengers;
            if (finalCount >= availableBus.seats) {
                await prisma.bus.update({
                    where: { id: availableBus.id },
                    data: { status: 'Penuh' }
                });
            }
        }
    }
}
