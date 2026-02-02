'use server';

import { prisma } from '@/lib/prisma';

export async function getDashboardStats() {
    try {
        const [total, verified, pending, rejected] = await Promise.all([
            prisma.registrant.count(),
            prisma.registrant.count({ where: { status: 'Approved' } }),
            prisma.registrant.count({ where: { status: 'Pending' } }),
            prisma.registrant.count({ where: { status: 'Rejected' } }),
        ]);

        const destinationStats = await prisma.registrant.groupBy({
            by: ['tujuan'],
            _count: {
                tujuan: true,
            },
            orderBy: {
                _count: {
                    tujuan: 'desc',
                },
            },
            take: 6,
        });

        const recentRegistrants = await prisma.registrant.findMany({
            take: 10,
            orderBy: {
                createdAt: 'desc',
            },
        });

        return {
            stats: {
                total,
                verified,
                pending,
                rejected,
            },
            chartData: destinationStats.map((item: { tujuan: string; _count: { tujuan: number } }) => ({
                name: item.tujuan,
                value: item._count.tujuan,
            })),
            recentRegistrants,
        };

    } catch (error) {
        console.error("Dashboard Stats Error:", error);
        return null;
    }
}
