'use server';

import { prisma } from '@/lib/prisma';
import { supabaseAdmin } from '@/lib/supabase-admin';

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

        // Calculate Monthly Trends (Client-side aggregation for simplicity/compatibility)
        // In a very large app, use raw SQL: SELECT DATE_TRUNC('month', "createdAt") ...
        const allRegistrants = await prisma.registrant.findMany({
            select: { createdAt: true }
        });

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = months.map(month => ({ name: month, value: 0 }));

        allRegistrants.forEach((reg: { createdAt: Date }) => {
            const monthIndex = new Date(reg.createdAt).getMonth();
            monthlyData[monthIndex].value += 1;
        });

        console.log('[Dashboard Stats] Total:', total);
        console.log('[Dashboard Stats] Verified:', verified);
        // console.log('[Dashboard Stats] Monthly:', monthlyData);

        return {
            stats: {
                total,
                verified,
                pending,
                rejected,
            },
            // Existing Pie/Bar Data (Destination)
            // Existing Pie/Bar Data (Destination)
            chartData: destinationStats.map((item: { tujuan: string; _count: { tujuan: number } }) => {
                const totalQuota = 150; // Mock quota per destination (adjusted for demo)
                const used = item._count.tujuan;
                return {
                    name: item.tujuan,
                    value: used, // For Pie Chart compatibility
                    used: used,
                    available: Math.max(0, totalQuota - used)
                };
            }),
            // New Monthly Trend Data
            monthlyData,
            recentRegistrants,
        };

    } catch (error) {
        console.error("Dashboard Stats Error:", error);
        return null;
    }
}

export async function getTrafficStats(params: { type: 'yearly' | 'monthly' | 'daily'; year?: number; month?: number }) {
    try {
        const { type, year, month } = params;

        // Fetch needed data (optimizable with raw queries for large datasets)
        if (type === 'yearly') {
            const registrants = await prisma.registrant.findMany({
                select: { createdAt: true }
            });

            // Group by Year
            const yearlyMap = new Map<string, number>();
            registrants.forEach((reg: { createdAt: Date }) => {
                const y = new Date(reg.createdAt).getFullYear().toString();
                yearlyMap.set(y, (yearlyMap.get(y) || 0) + 1);
            });

            // Convert to array and sort
            return Array.from(yearlyMap.entries())
                .map(([name, value]) => ({ name, value }))
                .sort((a, b) => a.name.localeCompare(b.name));
        }

        if (type === 'monthly') {
            const targetYear = year || new Date().getFullYear();
            // Fetch for specific year
            const startOfYear = new Date(targetYear, 0, 1);
            const endOfYear = new Date(targetYear + 1, 0, 0);

            const registrants = await prisma.registrant.findMany({
                where: {
                    createdAt: {
                        gte: startOfYear,
                        lte: endOfYear
                    }
                },
                select: { createdAt: true }
            });

            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const monthlyData = months.map(month => ({ name: month, value: 0 }));

            registrants.forEach((reg: { createdAt: Date }) => {
                const mIndex = new Date(reg.createdAt).getMonth();
                monthlyData[mIndex].value += 1;
            });

            return monthlyData;
        }

        if (type === 'daily') {
            const targetYear = year || new Date().getFullYear();
            const targetMonth = month !== undefined ? month : new Date().getMonth();

            const startOfMonth = new Date(targetYear, targetMonth, 1);
            const endOfMonth = new Date(targetYear, targetMonth + 1, 0);

            const registrants = await prisma.registrant.findMany({
                where: {
                    createdAt: {
                        gte: startOfMonth,
                        lte: endOfMonth
                    }
                },
                select: { createdAt: true }
            });

            const daysInMonth = endOfMonth.getDate();
            const dailyData = Array.from({ length: daysInMonth }, (_, i) => ({
                name: (i + 1).toString(),
                value: 0
            }));

            registrants.forEach((reg: { createdAt: Date }) => {
                const dIndex = new Date(reg.createdAt).getDate() - 1; // 1-based to 0-based
                if (dailyData[dIndex]) {
                    dailyData[dIndex].value += 1;
                }
            });

            return dailyData;
        }

        return [];

    } catch (error) {
        console.error("Traffic Stats Error:", error);
        return [];
    }
}

export async function getRegistrants(
    page: number = 1,
    limit: number = 10,
    query: string = '',
    status: string = '',
    tujuan: string = '',
    skipSignedUrls: boolean = false
) {
    try {
        const skip = (page - 1) * limit;

        const whereCondition: any = {};

        if (query) {
            whereCondition.OR = [
                { nama: { contains: query, mode: 'insensitive' } },
                { nik: { contains: query, mode: 'insensitive' } },
                { phone: { contains: query, mode: 'insensitive' } },
                { tujuan: { contains: query, mode: 'insensitive' } }
            ];
        }

        if (status && status !== 'All') {
            whereCondition.status = status;
        }

        if (tujuan && tujuan !== 'All') {
            whereCondition.tujuan = tujuan;
        }

        // If limit is -1, fetch all matching records (for export)
        const fetchArgs: any = {
            where: whereCondition,
            orderBy: { createdAt: 'desc' },
            include: { bus: true }
        };

        if (limit !== -1) {
            fetchArgs.skip = skip;
            fetchArgs.take = limit;
        }

        const [registrants, total] = await Promise.all([
            prisma.registrant.findMany(fetchArgs),
            prisma.registrant.count({ where: whereCondition })
        ]);

        // Skip signed URL generation for exports (much faster)
        if (skipSignedUrls) {
            return {
                registrants,
                total,
                totalPages: limit === -1 ? 1 : Math.ceil(total / limit),
                currentPage: page
            };
        }

        // Batch Signed URL Generation (much faster than sequential)
        // Collect all KTP paths that need signing
        const pathsToSign: { index: number; path: string }[] = [];
        registrants.forEach((reg, index) => {
            if (reg.ktpUrl && reg.ktpUrl.includes('/documents/')) {
                const parts = reg.ktpUrl.split('/documents/');
                if (parts.length > 1) {
                    pathsToSign.push({ index, path: parts[1] });
                }
            }
        });

        // Generate all signed URLs in a single batch request
        let signedUrlsMap = new Map<number, string>();
        if (pathsToSign.length > 0) {
            try {
                const { data, error } = await supabaseAdmin.storage
                    .from('documents')
                    .createSignedUrls(
                        pathsToSign.map(p => p.path),
                        3600 // 1 hour validity
                    );

                if (data && !error) {
                    data.forEach((item, i) => {
                        if (item.signedUrl) {
                            signedUrlsMap.set(pathsToSign[i].index, item.signedUrl);
                        }
                    });
                }
            } catch (e) {
                console.error("Batch signing error:", e);
            }
        }

        // Apply signed URLs to registrants
        const registrantsWithSignedUrls = registrants.map((reg, index) => ({
            ...reg,
            ktpUrl: signedUrlsMap.get(index) || reg.ktpUrl
        }));

        return {
            registrants: registrantsWithSignedUrls,
            total,
            totalPages: limit === -1 ? 1 : Math.ceil(total / limit),
            currentPage: page
        };
    } catch (error) {
        console.error("Get Registrants Error:", error);
        return { registrants: [], total: 0, totalPages: 0, currentPage: 1 };
    }
}

export async function updateRegistrantStatus(id: string, status: 'Approved' | 'Rejected' | 'Pending') {
    try {
        const registrant = await prisma.registrant.findUnique({ where: { id } });

        if (!registrant) {
            return { success: false, error: 'Registrant not found' };
        }

        let updateData: any = { status };

        // Auto-assign bus if Approved and no bus assigned (or even if reassigned, but let's stick to simple first)
        // Only assign if currently not assigned or if we want to ensure valid bus
        if (status === 'Approved') {
            // Find destination ID based on string name (Logic limitation: Text mismatch risk)
            // Ideally registrant should have destinationId. 
            // For now, look up Destination by name
            const dest = await prisma.destination.findFirst({
                where: { name: registrant.tujuan }
            });

            if (dest) {
                // Find buses for this destination
                const buses = await prisma.bus.findMany({
                    where: { destinationId: dest.id },
                    include: { _count: { select: { registrants: true } } },
                    orderBy: { name: 'asc' }
                });

                // Find first bus with available seats
                const availableBus = buses.find(b => b._count.registrants < b.seats);

                if (availableBus) {
                    updateData.busId = availableBus.id;
                } else {
                    // Optional: Warn that no bus is available, but still approve? 
                    // Or Fail approval?
                    // User requirement: "if one bus is full, another passenger passing to another bus"
                    // Implies we should assign. If all full, maybe we leave busId null (Waiting List) or Error.
                    // Let's allow approval but return a warning if no bus found?
                    // Or keep busId null.
                    console.warn(`No bus available for destination ${registrant.tujuan}`);
                }
            }
        } else if (status === 'Pending' || status === 'Rejected') {
            // Remove bus assignment if rolled back
            updateData.busId = null;
        }

        await prisma.registrant.update({
            where: { id },
            data: updateData,
        });

        // In a real app, you might want to send an email/WA notification here

        return { success: true };
    } catch (error) {
        console.error("Update Status Error:", error);

        return { success: false, error: 'Failed to update status' };
    }
}

export async function deleteRegistrant(id: string) {
    try {
        await prisma.registrant.delete({
            where: { id },
        });
        return { success: true };
    } catch (error) {
        console.error("Delete Registrant Error:", error);
        return { success: false, error: 'Failed to delete registrant' };
    }
}

export async function updateRegistrantDestination(id: string, destination: string) {
    try {
        await prisma.registrant.update({
            where: { id },
            data: { tujuan: destination },
        });
        return { success: true };
    } catch (error) {
        console.error("Update Destination Error:", error);
        return { success: false, error: 'Failed to update destination' };
    }
}
