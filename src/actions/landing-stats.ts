'use server';

import { prisma } from '@/lib/prisma';

export async function getLandingStats() {
    try {
        const totalQuota = 1000; // Hardcoded quota for now

        const totalRegistered = await prisma.registrant.count();
        const totalVerified = await prisma.registrant.count({
            where: {
                status: 'Approved'
            }
        });


        console.log('[Landing Stats] totalRegistered:', totalRegistered);
        console.log('[Landing Stats] totalVerified:', totalVerified);

        return {
            totalQuota,
            totalRegistered,
            remainingQuota: Math.max(0, totalQuota - totalRegistered),
            totalVerified
        };
    } catch (error) {
        console.error('Error fetching stats:', error);
        return {
            totalQuota: 1000,
            totalRegistered: 0,
            remainingQuota: 1000,
            totalVerified: 0
        };
    }
}
