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
                    // @ts-ignore
                    seatNumber: null,
                    // @ts-ignore
                    ticketCode: null,
                    // @ts-ignore
                    rejectionReason: rejectionReason || 'Data tidak sesuai ketentuan.'
                }
            });
            revalidatePath('/admin/verifikasi');
            revalidatePath('/admin/data-pemudik');
            return { success: true, message: 'Pendaftaran telah ditolak dengan alasan.' };
        }

        // 3. Handle APPROVED flow (Transactional)
        return await prisma.$transaction(async (tx) => {
            // Find destination
            const destination = await tx.destination.findFirst({
                where: { name: mainRegistrant.tujuan }
            });

            if (!destination) {
                throw new Error(`Tujuan "${mainRegistrant.tujuan}" tidak ditemukan.`);
            }

            // Find available bus for this destination
            const buses = await tx.bus.findMany({
                where: { destinationId: destination.id },
                include: {
                    _count: {
                        select: { registrants: { where: { status: 'Approved' } } }
                    }
                }
            });

            // Filter bus that has enough remaining seats
            const availableBus = buses.find(bus => {
                const remainingSeats = bus.seats - bus._count.registrants;
                return remainingSeats >= totalPassengers;
            });

            if (!availableBus) {
                return {
                    success: false,
                    error: 'Armada penuh atau tidak tersedia. Silakan tambah armada atau pilih bus lain.'
                };
            }

            // Generate Ticket Codes and Seat Numbers
            // Simple seat numbering: find the highest seat number currently used in this bus
            const assignedRegistrants = await tx.registrant.findMany({
                where: {
                    busId: availableBus.id,
                    status: 'Approved',
                    // @ts-ignore
                    seatNumber: { not: null }
                },
                // @ts-ignore
                select: { seatNumber: true }
            });

            // Convert seat numbers to numeric array to find the max
            const usedSeats = assignedRegistrants
                .map(r => {
                    // @ts-ignore
                    return parseInt(r.seatNumber || '0');
                })
                .filter(n => !isNaN(n));

            let lastSeat = usedSeats.length > 0 ? Math.max(...usedSeats) : 0;

            // Update all members
            for (let i = 0; i < groupMembers.length; i++) {
                const member = groupMembers[i];
                const seatNo = lastSeat + i + 1;
                const ticketCode = `TKT-${mainRegistrant.bookingCode}-${seatNo}`;

                await tx.registrant.update({
                    where: { id: member.id },
                    data: {
                        status: 'Approved',
                        busId: availableBus.id,
                        // @ts-ignore
                        seatNumber: seatNo.toString(),
                        // @ts-ignore
                        ticketCode: ticketCode,
                        // @ts-ignore
                        rejectionReason: null // Clear any previous rejection reason
                    }
                });
            }

            return {
                success: true,
                message: 'Pendaftaran berhasil disetujui.',
                data: {
                    busName: availableBus.name,
                    nopol: availableBus.nopol,
                    totalPassengers
                }
            };
        });

    } catch (error: any) {
        console.error("Verification Error:", error);
        return { success: false, error: error.message || 'Gagal melakukan verifikasi.' };
    } finally {
        revalidatePath('/admin/verifikasi');
        revalidatePath('/admin/data-pemudik');
        revalidatePath('/admin');
    }
}
