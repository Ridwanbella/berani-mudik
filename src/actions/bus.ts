'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getBuses(destinationId?: number, transportGroupId?: number) {
    try {
        const where: any = {};
        if (destinationId) where.destinationId = destinationId;
        if (transportGroupId) where.transportGroupId = transportGroupId;

        const buses = await prisma.bus.findMany({
            where,
            include: {
                destination: true,
                transportGroup: true,
                _count: {
                    select: { registrants: true }
                }
            },
            orderBy: { name: 'asc' }
        });
        return buses;
    } catch (error) {
        console.error("Error getting buses:", error);
        return [];
    }
}

export async function createBus(data: { name: string; nopol: string; seats: number; destinationId: number }) {
    try {
        const bus = await prisma.bus.create({
            data: {
                name: data.name,
                nopol: data.nopol,
                seats: data.seats,
                destinationId: Number(data.destinationId)
            }
        });
        revalidatePath('/admin');
        return { success: true, bus };
    } catch (error) {
        console.error("Error creating bus:", error);
        return { success: false, error: 'Gagal membuat bus. Pastikan Nopol unik.' };
    }
}

export async function updateBus(id: number, data: { name: string; nopol: string; seats: number; destinationId: number }) {
    try {
        const bus = await prisma.bus.update({
            where: { id },
            data: {
                name: data.name,
                nopol: data.nopol,
                seats: data.seats,
                destinationId: Number(data.destinationId)
            }
        });
        revalidatePath('/admin');
        return { success: true, bus };
    } catch (error) {
        console.error("Error updating bus:", error);
        return { success: false, error: 'Gagal update bus.' };
    }
}

export async function deleteBus(id: number) {
    try {
        await prisma.bus.delete({
            where: { id }
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Gagal menghapus bus. Mungkin ada penumpang.' };
    }
}

export async function assignBusToRegistrant(registrantId: string, destinationName: string) {
    try {
        const registrant = await prisma.registrant.findUnique({ where: { id: registrantId } });
        if (!registrant) return null;

        const dest = await prisma.destination.findFirst({ where: { name: destinationName } });
        if (!dest) return null;

        // Get all buses for this destination with current counts
        const buses = await prisma.bus.findMany({
            where: { destinationId: dest.id },
            include: { _count: { select: { registrants: true } } }
        });

        // Smart Assignment Logic
        let targetBusId: number | null = null;

        // 1. Check Group Preference (Same Booking Code)
        if (registrant.bookingCode) {
            const groupMembersWithBus = await prisma.registrant.findFirst({
                where: {
                    bookingCode: registrant.bookingCode,
                    id: { not: registrantId },
                    busId: { not: null }
                }
            });

            if (groupMembersWithBus && groupMembersWithBus.busId) {
                const preferredBus = buses.find(b => b.id === groupMembersWithBus.busId);
                // Check if preferred bus has seats
                if (preferredBus && preferredBus._count.registrants < preferredBus.seats) {
                    targetBusId = preferredBus.id;
                }
            }
        }

        // 2. Fallback: Find bus with MOST available seats (to accommodate potential group members)
        if (!targetBusId) {
            // Calculate availability
            const availableBuses = buses
                .map(b => ({ ...b, available: b.seats - b._count.registrants }))
                .filter(b => b.available > 0)
                .sort((a, b) => b.available - a.available); // Descending availability

            if (availableBuses.length > 0) {
                targetBusId = availableBuses[0].id;
            }
        }

        return targetBusId;

    } catch (error) {
        console.error("Auto Assign Error:", error);
        return null;
    }
}
