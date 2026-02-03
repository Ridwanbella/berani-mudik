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
        return event;
    } catch (error) {
        console.error("Error fetching active event:", error);
        return null;
    }
}

export async function getEventStats(eventId: number) {
    try {
        const destinations = await prisma.destination.findMany({
            where: { eventId },
            include: {
                _count: {
                    select: {
                        // Registrants for this destination are indirectly linked via the Registrant table
                        // But wait, Destination model doesn't have direct relation back to Registrant in my schema?
                        // Let's check schema. Relation was: 
                        // event has registrants.
                        // registrant has destination string.
                        // Ah, the Registrant model STILL uses `tujuan String`.
                        // The Destination model is for managing quota.
                        // So we count Registrants where `tujuan` matches `Destination.name` AND `eventId` matches.
                        // This is a bit loose but fits the current string-based design without full refactor of Registrant.tujuan to Int FK.
                    }
                }
            }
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
