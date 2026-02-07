'use server';

import { prisma } from '@/lib/prisma';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { assignBusToRegistrant } from './bus';
import { revalidatePath } from 'next/cache';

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
            _count: { tujuan: true },
            orderBy: { _count: { tujuan: 'desc' } },
            take: 6,
        });

        const recentRegistrants = await prisma.registrant.findMany({
            take: 10,
            orderBy: { createdAt: 'desc' },
        });

        const allRegistrants = await prisma.registrant.findMany({
            select: { createdAt: true }
        });

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = months.map(month => ({ name: month, value: 0 }));

        allRegistrants.forEach((reg: { createdAt: Date }) => {
            const monthIndex = new Date(reg.createdAt).getMonth();
            monthlyData[monthIndex].value += 1;
        });

        return {
            stats: { total, verified, pending, rejected },
            chartData: destinationStats.map((item: any) => ({
                name: item.tujuan,
                value: item._count.tujuan,
                used: item._count.tujuan,
                available: Math.max(0, 150 - item._count.tujuan)
            })),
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
        const all = await prisma.registrant.findMany({ select: { createdAt: true } });

        if (type === 'yearly') {
            const yearlyMap = new Map<string, number>();
            all.forEach((reg: any) => {
                const y = new Date(reg.createdAt).getFullYear().toString();
                yearlyMap.set(y, (yearlyMap.get(y) || 0) + 1);
            });
            return Array.from(yearlyMap.entries())
                .map(([name, value]) => ({ name, value }))
                .sort((a, b) => a.name.localeCompare(b.name));
        }

        if (type === 'monthly') {
            const targetYear = year || new Date().getFullYear();
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const monthlyData = months.map(m => ({ name: m, value: 0 }));
            all.filter(r => new Date(r.createdAt).getFullYear() === targetYear)
                .forEach(r => monthlyData[new Date(r.createdAt).getMonth()].value++);
            return monthlyData;
        }

        if (type === 'daily') {
            const targetYear = year || new Date().getFullYear();
            const targetMonth = month !== undefined ? month : new Date().getMonth();
            const endOfMonth = new Date(targetYear, targetMonth + 1, 0);
            const daysInMonth = endOfMonth.getDate();
            const dailyData = Array.from({ length: daysInMonth }, (_, i) => ({ name: (i + 1).toString(), value: 0 }));

            all.filter(r => {
                const d = new Date(r.createdAt);
                return d.getFullYear() === targetYear && d.getMonth() === targetMonth;
            }).forEach(r => dailyData[new Date(r.createdAt).getDate() - 1].value++);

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

        if (status && status !== 'All') whereCondition.status = status;
        if (tujuan && tujuan !== 'All') whereCondition.tujuan = tujuan;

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

        if (skipSignedUrls) {
            return { registrants, total, totalPages: limit === -1 ? 1 : Math.ceil(total / limit), currentPage: page };
        }

        const pathsToSign: { index: number; path: string }[] = [];
        registrants.forEach((reg, index) => {
            if (reg.ktpUrl && !reg.ktpUrl.startsWith('http')) {
                pathsToSign.push({ index, path: reg.ktpUrl });
            }
        });

        let signedUrlsMap = new Map<number, string>();
        if (pathsToSign.length > 0) {
            try {
                const { data } = await supabaseAdmin.storage
                    .from('documents')
                    .createSignedUrls(pathsToSign.map(p => p.path), 3600);

                if (data) {
                    data.forEach((item, i) => {
                        if (item.signedUrl) signedUrlsMap.set(pathsToSign[i].index, item.signedUrl);
                    });
                }
            } catch (e) {
                console.error("Batch signing error:", e);
            }
        }

        const registrantsWithUrls = registrants.map((reg, index) => ({
            ...reg,
            ktpUrl: signedUrlsMap.get(index) || reg.ktpUrl
        }));

        return {
            registrants: registrantsWithUrls,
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
        if (!registrant) return { success: false, error: 'Registrant not found' };

        let updateData: any = { status };
        if (status === 'Approved') {
            await assignBusToRegistrant(id, registrant.tujuan);
        } else if (status === 'Pending' || status === 'Rejected') {
            updateData.busId = null;
        }

        await prisma.registrant.update({ where: { id }, data: updateData });
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to update status' };
    }
}

export async function deleteRegistrant(id: string) {
    try {
        await prisma.registrant.delete({ where: { id } });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to delete registrant' };
    }
}

export async function createRegistrantAdmin(formData: FormData) {
    try {
        const nama = formData.get('nama') as string;
        const nik = formData.get('nik') as string;
        const phone = formData.get('phone') as string;
        const tujuan = formData.get('tujuan') as string;
        const alamat_saat_ini = formData.get('alamat_saat_ini') as string;
        const hubungan = formData.get('hubungan') as string;
        const tempat_lahir = formData.get('tempat_lahir') as string;
        const tanggal_lahir_str = formData.get('tanggal_lahir') as string;

        const registrant = await prisma.registrant.create({
            data: {
                nama,
                nik,
                phone,
                tujuan,
                alamat_saat_ini,
                hubungan,
                tempat_lahir,
                tanggal_lahir: tanggal_lahir_str ? new Date(tanggal_lahir_str) : null,
                status: 'Pending',
                eventId: 1,
            }
        });

        revalidatePath('/admin');
        return { success: true, registrant };
    } catch (error) {
        console.error("Create Registrant Admin Error:", error);
        return { success: false, message: 'Gagal membuat data pemudik. Pastikan NIK belum terdaftar.' };
    }
}

export async function updateRegistrantAdmin(id: string, formData: FormData) {
    try {
        const nama = formData.get('nama') as string;
        const nik = formData.get('nik') as string;
        const phone = formData.get('phone') as string;
        const tujuan = formData.get('tujuan') as string;
        const status = formData.get('status') as string;
        const alamat_saat_ini = formData.get('alamat_saat_ini') as string;
        const hubungan = formData.get('hubungan') as string;
        const tempat_lahir = formData.get('tempat_lahir') as string;
        const tanggal_lahir_str = formData.get('tanggal_lahir') as string;

        const registrant = await prisma.registrant.update({
            where: { id },
            data: {
                nama,
                nik,
                phone,
                tujuan,
                status,
                alamat_saat_ini,
                hubungan,
                tempat_lahir,
                tanggal_lahir: tanggal_lahir_str ? new Date(tanggal_lahir_str) : null,
            }
        });

        revalidatePath('/admin');
        return { success: true, registrant };
    } catch (error) {
        console.error("Update Registrant Admin Error:", error);
        return { success: false, message: 'Gagal memperbarui data pemudik.' };
    }
}
