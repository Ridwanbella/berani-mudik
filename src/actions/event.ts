'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getActiveEvent() {
    try {
        const event = await prisma.event.findFirst({
            where: { isActive: true },
            include: {
                destinations: {
                    where: { isOpen: true },
                    orderBy: { name: 'asc' }
                }
            }
        });

        if (!event) return null;

        // Populate 'used' count for each destination dynamically
        const destinationsWithUsage = await Promise.all(event.destinations.map(async (dest) => {
            const used = await prisma.registrant.count({
                where: {
                    eventId: event.id,
                    tujuan: dest.name,
                    status: { in: ['Approved', 'Pending'] }
                }
            });
            return { ...dest, used };
        }));

        return { ...event, destinations: destinationsWithUsage };
    } catch (error) {
        console.error("Error fetching active event:", error);
        return null;
    }
}

export async function getEventStats(eventId: number) {
    try {
        const destinations = await prisma.destination.findMany({
            where: { eventId }
        });

        // Manual aggregation because of the string-based key
        const stats = await Promise.all(destinations.map(async (dest) => {
            const usage = await prisma.registrant.count({
                where: {
                    eventId: eventId,
                    tujuan: dest.name,
                    status: {
                        in: ['Approved', 'Pending', 'Reserved'] // All "taking a slot" or "waiting for one"
                        // Actually, 'Reserved' takes a slot in the "Waiting List", not the main quota?
                        // Usually Quota = Approved + Pending. Reserved is overflow.
                        // Let's count 'Approved' and 'Pending' as Consuming Quota.
                    }
                }
            });

            return {
                ...dest,
                usage,
                remaining: Math.max(0, dest.quota - usage),
                isFull: usage >= dest.quota
            };
        }));

        return stats;
    } catch (error) {
        console.error("Error getting event stats:", error);
        return [];
    }
}
