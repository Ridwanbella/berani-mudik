'use server';

import { prisma } from '@/lib/prisma';

export async function getLandingStats() {
    try {
        // Get active event
        const activeEvent = await prisma.event.findFirst({
            where: { isActive: true },
            orderBy: { startDate: 'desc' } // Get most recent active event
        });

        if (!activeEvent) {
            return {
                totalQuota: 0,
                totalRegistered: 0,
                remainingQuota: 0,
                totalVerified: 0,
                eventName: 'Belum Ada Event',
                eventYear: new Date().getFullYear(),
                registrationStart: null,
                registrationEnd: null,
                departureDate: null,
                destinationsStats: []
            };
        }

        // Calculate total quota from all routes of this event
        const routes = await prisma.route.findMany({
            where: { eventId: activeEvent.id, isActive: true },
            select: { capacityTotal: true, capacityUsed: true }
        });

        const totalQuota = routes.reduce((sum, route) => sum + route.capacityTotal, 0);
        const totalUsed = routes.reduce((sum, route) => sum + route.capacityUsed, 0);

        // Get registrants stats
        const totalRegistered = await prisma.registrant.count({
            where: {
                eventId: activeEvent.id
            }
        });

        const totalVerified = await prisma.registrant.count({
            where: {
                eventId: activeEvent.id,
                status: 'Approved'
            }
        });

        const destinationsStats = await prisma.registrant.groupBy({
            by: ['tujuan'],
            _count: {
                tujuan: true,
            },
            where: {
                eventId: activeEvent.id,
            },
            orderBy: {
                _count: {
                    tujuan: 'desc'
                }
            }
        });

        const formattedDestinations = destinationsStats.map((stat) => ({
            name: stat.tujuan,
            count: stat._count.tujuan
        }));

        return {
            totalQuota,
            totalRegistered,
            remainingQuota: Math.max(0, totalQuota - totalUsed),
            totalVerified,
            destinationsStats: formattedDestinations,
            eventName: activeEvent.name,
            eventYear: activeEvent.startDate.getFullYear(),
            registrationStart: activeEvent.startDate,
            registrationEnd: activeEvent.endDate,
            departureDate: activeEvent.departureDate
        };
    } catch (error) {
        console.error('Error fetching stats:', error);
        return {
            totalQuota: 0,
            totalRegistered: 0,
            remainingQuota: 0,
            totalVerified: 0,
            destinationsStats: [],
            eventName: 'Error',
            eventYear: new Date().getFullYear(),
            registrationStart: null,
            registrationEnd: null,
            departureDate: null
        };
    }
}
