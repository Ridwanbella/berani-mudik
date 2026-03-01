'use server';

import { prisma } from '@/lib/prisma';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { assignBusToRegistrant } from './bus';
import { revalidatePath } from 'next/cache';

export async function getDashboardStats(eventId: string = 'All') {
    try {
        const whereCondition: any = {};
        if (eventId && eventId !== 'All') {
            whereCondition.eventId = parseInt(eventId);
        }

        const [total, verified, pending, rejected, totalMain, totalFamily] = await Promise.all([
            prisma.registrant.count({ where: whereCondition }),
            prisma.registrant.count({ where: { ...whereCondition, status: 'Approved' } }),
            prisma.registrant.count({ where: { ...whereCondition, status: 'Pending' } }),
            prisma.registrant.count({ where: { ...whereCondition, status: 'Rejected' } }),
            prisma.registrant.count({ where: { ...whereCondition, parentId: null } }),
            prisma.registrant.count({ where: { ...whereCondition, parentId: { not: null } } }),
        ]);

        // Get total capacity and usage per destination
        const destinationRoutes = await prisma.route.findMany({
            where: eventId && eventId !== 'All' ? { eventId: parseInt(eventId) } : {},
            include: {
                destination: true
            }
        });

        const routeStatsMap = new Map<string, { total: number, used: number }>();
        destinationRoutes.forEach(route => {
            const destName = route.destination.name;
            const current = routeStatsMap.get(destName) || { total: 0, used: 0 };
            routeStatsMap.set(destName, {
                total: current.total + (route.capacityTotal || 0),
                used: current.used + (route.capacityUsed || 0)
            });
        });

        const destinationStats = Array.from(routeStatsMap.entries()).map(([name, stats]) => ({
            tujuan: name,
            count: stats.used,
            total: stats.total
        })).sort((a, b) => b.count - a.count).slice(0, 6);

        const recentRegistrants = await prisma.registrant.findMany({
            where: whereCondition,
            take: 10,
            orderBy: { createdAt: 'desc' },
        });

        const allRegistrants = await prisma.registrant.findMany({
            where: whereCondition,
            select: { createdAt: true }
        });

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = months.map(month => ({ name: month, value: 0 }));

        allRegistrants.forEach((reg: { createdAt: Date }) => {
            const monthIndex = new Date(reg.createdAt).getMonth();
            monthlyData[monthIndex].value += 1;
        });

        return {
            stats: { total, verified, pending, rejected, totalMain, totalFamily },
            chartData: destinationStats.map((item: any) => ({
                name: item.tujuan,
                value: item.count,
                used: item.count,
                available: Math.max(0, item.total - item.count)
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
    search: string = '',
    status: string = '',
    tujuan: string = '',
    isExport: boolean = false,
    mainOnly: boolean = false,
    eventId: string = ''
) {
    try {
        const skip = (page - 1) * limit;
        const whereCondition: any = {};

        // Only show primary registrants (no family members) when mainOnly is true
        if (mainOnly) {
            whereCondition.parentId = null;
        }

        if (search) {
            whereCondition.OR = [
                { nama: { contains: search, mode: 'insensitive' } },
                { nik: { contains: search, mode: 'insensitive' } },
                { phone: { contains: search, mode: 'insensitive' } },
                { bookingCode: { contains: search, mode: 'insensitive' } },
                { tujuan: { contains: search, mode: 'insensitive' } }
            ];
        }

        if (status && status !== 'All') whereCondition.status = status;
        if (tujuan && tujuan !== 'All') whereCondition.tujuan = tujuan;
        if (eventId && eventId !== 'All') whereCondition.eventId = parseInt(eventId);

        const fetchArgs: any = {
            where: whereCondition,
            orderBy: { createdAt: 'desc' },
            include: { bus: { include: { Armada: true } }, armada: true, event: { select: { id: true, name: true, departureDate: true } } }
        };

        if (limit !== -1) {
            fetchArgs.skip = skip;
            fetchArgs.take = limit;
        }

        const [registrants, total] = await Promise.all([
            prisma.registrant.findMany(fetchArgs),
            prisma.registrant.count({ where: whereCondition })
        ]);

        // Always include passenger count and group members for better data integrity
        // 1. Calculate Passenger Counts & Group Members
        const registrantsWithDetails = await Promise.all(registrants.map(async (reg) => {
            const group = await prisma.registrant.findMany({
                where: { bookingCode: reg.bookingCode || 'UNKNOWN' },
                orderBy: { createdAt: 'asc' }
            });

            // For now, since we are usually iterating over mainOnly=true results, reg IS the main one.
            const groupMembers = group.filter(m => m.id !== reg.id);

            return {
                ...reg,
                passengerCount: group.length || 1,
                groupMembers: groupMembers
            };
        }));

        // 2. Generate Signed URLs for KTP, KK, and family KTPs
        const pathsToSign: { index: number; type: 'ktp' | 'kk' | 'familyKtp'; path: string; famIndex?: number }[] = [];

        registrantsWithDetails.forEach((reg, index) => {
            if (reg.ktpUrl && !reg.ktpUrl.startsWith('http')) {
                pathsToSign.push({ index, type: 'ktp', path: reg.ktpUrl });
            }
            if (reg.kkUrl && !reg.kkUrl.startsWith('http')) {
                pathsToSign.push({ index, type: 'kk', path: reg.kkUrl });
            }
            if (reg.groupMembers && reg.groupMembers.length > 0) {
                reg.groupMembers.forEach((fam, famIndex) => {
                    if (fam.ktpUrl && !fam.ktpUrl.startsWith('http')) {
                        pathsToSign.push({ index, type: 'familyKtp', path: fam.ktpUrl, famIndex });
                    }
                });
            }
        });

        let signedKtpMap = new Map<number, string>();
        let signedKkMap = new Map<number, string>();
        let signedFamilyKtpMap = new Map<string, string>(); // key: `${index}-${famIndex}`

        if (pathsToSign.length > 0) {
            try {
                // Supabase createSignedUrls has a limit of 100 paths per call usually, so we split it if too large
                // Assuming it's < 100 for a pagination of 10-20 items
                const { data } = await supabaseAdmin.storage
                    .from('documents')
                    .createSignedUrls(pathsToSign.map(p => p.path), 3600);

                if (data) {
                    data.forEach((item, i) => {
                        if (item.signedUrl) {
                            const pInfo = pathsToSign[i];
                            if (pInfo.type === 'ktp') {
                                signedKtpMap.set(pInfo.index, item.signedUrl);
                            } else if (pInfo.type === 'kk') {
                                signedKkMap.set(pInfo.index, item.signedUrl);
                            } else if (pInfo.type === 'familyKtp' && pInfo.famIndex !== undefined) {
                                signedFamilyKtpMap.set(`${pInfo.index}-${pInfo.famIndex}`, item.signedUrl);
                            }
                        }
                    });
                }
            } catch (e) {
                console.error("Batch signing error:", e);
            }
        }

        // 3. Merge Signed URLs
        const finalRegistrants = registrantsWithDetails.map((reg, index) => {
            const mappedGroupMembers = reg.groupMembers.map((fam, famIndex) => ({
                ...fam,
                ktpUrl: signedFamilyKtpMap.get(`${index}-${famIndex}`) || fam.ktpUrl
            }));

            return {
                ...reg,
                ktpUrl: signedKtpMap.get(index) || reg.ktpUrl,
                kkUrl: signedKkMap.get(index) || reg.kkUrl,
                groupMembers: mappedGroupMembers
            };
        });

        return {
            registrants: finalRegistrants,
            total,
            totalPages: limit === -1 ? 1 : Math.ceil(total / limit),
            currentPage: page
        };
    } catch (error) {
        console.error("Get Registrants Error:", error);
        return { registrants: [], total: 0, totalPages: 0, currentPage: 1 };
    }
}

export async function getRegistrantDetail(id: string) {
    try {
        const main = await prisma.registrant.findUnique({
            where: { id },
            include: { bus: true, armada: true, event: { select: { departureDate: true } } }
        });

        if (!main) return null;

        // If it's a family member, we might want to get their siblings/parent too,
        // but typically we focus on the group.
        // If main.parentId is null, it's a primary registrant.
        const primaryId = main.parentId || main.id;

        const family = await prisma.registrant.findMany({
            where: {
                OR: [
                    { parentId: primaryId },
                    { id: primaryId }
                ],
                NOT: { id: main.id }
            },
            orderBy: { createdAt: 'asc' }
        });

        // If the one being viewed is a family member, we should probably treat the parent as "main" info
        // but for now let's just ensure we don't group everyone with null bookingCode.
        return { main, family };
    } catch (error) {
        console.error("Get Registrant Detail Error:", error);
        return null;
    }
}

export async function updateRegistrantStatus(id: string, status: 'Approved' | 'Rejected' | 'Pending') {
    try {
        const registrant = await prisma.registrant.findUnique({ where: { id } });
        if (!registrant) return { success: false, error: 'Registrant not found' };

        // Propagate status to all group members
        if (registrant.bookingCode) {
            // Find all members of this group
            const groupMembers = await prisma.registrant.findMany({
                where: { bookingCode: registrant.bookingCode }
            });

            if (status === 'Approved') {
                // Use a loop to assign each member individually but ensure consistency
                // Note: For groups, the regular verification flow (verifyRegistrant) 
                // is better because it handles seat adjacency.
                // But if using this manual dashboard update:
                for (const member of groupMembers) {
                    await prisma.registrant.update({
                        where: { id: member.id },
                        data: { status }
                    });
                    await assignBusToRegistrant(member.id, member.tujuan);
                }
            } else {
                // Reject or Pending: clear for all
                await prisma.registrant.updateMany({
                    where: { bookingCode: registrant.bookingCode },
                    data: { status, busId: null, armadaId: null, seatNumber: null, ticketCode: null }
                });
            }
        } else {
            // Fallback for single (legacy)
            let updateData: any = { status };
            if (status === 'Approved') {
                await prisma.registrant.update({ where: { id }, data: { status } });
                await assignBusToRegistrant(id, registrant.tujuan);
            } else {
                updateData.busId = null;
                updateData.armadaId = null;
                updateData.seatNumber = null;
                updateData.ticketCode = null;
                await prisma.registrant.update({ where: { id }, data: updateData });
            }
        }

        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to update status' };
    }
}

export async function deleteRegistrant(id: string) {
    try {
        const registrant = await prisma.registrant.findUnique({
            where: { id },
            select: { id: true, parentId: true, bookingCode: true }
        });

        if (!registrant) {
            return { success: false, error: 'Pendaftar tidak ditemukan.' };
        }

        const primaryId = registrant.parentId || registrant.id;
        const bookingCode = registrant.bookingCode;

        // Find all IDs to delete (Main + Family)
        const familyMembers = await prisma.registrant.findMany({
            where: {
                OR: [
                    { id: primaryId },
                    { parentId: primaryId },
                    { bookingCode: bookingCode }
                ]
            },
            select: { id: true }
        });

        const idsToDelete = familyMembers.map(m => m.id);

        if (idsToDelete.length === 0) {
            return { success: true }; // Already gone?
        }

        await prisma.$transaction(async (tx) => {
            // 1. Delete Related BookingSegments
            await tx.bookingSegment.deleteMany({
                where: { registrantId: { in: idsToDelete } }
            });

            // 2. Delete Related WaitingList entries
            await tx.waitingList.deleteMany({
                where: { registrantId: { in: idsToDelete } }
            });

            // 3. Delete Registrants
            await tx.registrant.deleteMany({
                where: { id: { in: idsToDelete } }
            });
        });

        revalidatePath('/admin');
        revalidatePath('/admin/pemudik');
        revalidatePath('/admin/verifikasi');

        return { success: true };
    } catch (error: any) {
        console.error("Delete Error:", error);
        return { success: false, error: 'Gagal menghapus data. Kemungkinan ada data terkait (Tiket/Segment) yang menahan.' };
    }
}

export async function deleteAllRegistrants() {
    try {
        await prisma.$transaction([
            prisma.bookingSegment.deleteMany({}),
            prisma.waitingList.deleteMany({}),
            prisma.registrant.deleteMany({}),
        ]);

        revalidatePath('/admin');
        revalidatePath('/admin/pemudik');
        revalidatePath('/admin/verifikasi');

        return { success: true, message: 'Semua data pemudik berhasil dihapus.' };
    } catch (error: any) {
        console.error("Delete All Error:", error);
        return { success: false, error: 'Gagal menghapus semua data.' };
    }
}

export async function createRegistrantAdmin(formData: FormData) {
    try {
        const nama = formData.get('nama') as string;
        const nik = formData.get('nik') as string;
        const phone = formData.get('phone') as string;
        const tujuan = formData.get('tujuan') as string;
        const alamat_saat_ini = formData.get('alamat_saat_ini') as string;
        const tempat_lahir = formData.get('tempat_lahir') as string;
        const tanggal_lahir_str = formData.get('tanggal_lahir') as string;
        const jenisKelamin = formData.get('jenisKelamin') as string;

        // Handle Passengers
        const passengersJson = formData.get('passengers') as string;
        let additionalPassengers: any[] = [];
        try {
            if (passengersJson) {
                additionalPassengers = JSON.parse(passengersJson);
            }
        } catch (e) {
            console.error("JSON Parse Error", e);
        }

        const randomRef = Math.random().toString(36).substring(2, 8).toUpperCase();
        const bookingCode = `BM26-${randomRef}`;

        // Get Event (Default 1 for now or fetch active)
        const event = await prisma.event.findFirst({ where: { isActive: true } });
        const eventId = event?.id || 1;

        // Handle File Uploads (Main)
        const ktpFile = formData.get('ktpFile') as File | null;
        let ktpUrl = undefined;
        if (ktpFile && ktpFile.size > 0) {
            const fileExt = ktpFile.type === 'application/pdf' ? 'pdf' : (ktpFile.type.split('/')[1] === 'jpeg' ? 'jpg' : ktpFile.type.split('/')[1]);
            const fileName = `ktp_${nik}_${eventId}_${Math.random().toString(36).substring(7)}.${fileExt}`;
            const { error: uploadError } = await supabaseAdmin.storage.from('documents').upload(`ktp/${fileName}`, ktpFile, { contentType: ktpFile.type, upsert: false });
            if (!uploadError) ktpUrl = `ktp/${fileName}`;
            else console.error("KTP Upload Error", uploadError);
        }

        const kkFile = formData.get('kkFile') as File | null;
        let kkUrl = undefined;
        if (kkFile && kkFile.size > 0) {
            const fileExt = kkFile.type === 'application/pdf' ? 'pdf' : (kkFile.type.split('/')[1] === 'jpeg' ? 'jpg' : kkFile.type.split('/')[1]);
            const fileName = `kk_${nik}_${eventId}_${Math.random().toString(36).substring(7)}.${fileExt}`;
            const { error: uploadError } = await supabaseAdmin.storage.from('documents').upload(`kk/${fileName}`, kkFile, { contentType: kkFile.type, upsert: false });
            if (!uploadError) kkUrl = `kk/${fileName}`;
            else console.error("KK Upload Error", uploadError);
        }

        let primaryRegistrantId = '';

        await prisma.$transaction(async (tx) => {
            // Create Main Registrant
            const mainReg = await tx.registrant.create({
                data: {
                    nama,
                    nik,
                    phone,
                    tujuan,
                    asal: formData.get('asal') as string, // Added asal
                    alamat_saat_ini: alamat_saat_ini,
                    hubungan: 'Kepala Keluarga',
                    // @ts-ignore
                    jenisKelamin,
                    tempat_lahir,
                    tanggal_lahir: tanggal_lahir_str ? new Date(tanggal_lahir_str) : null,
                    status: 'Pending',
                    eventId: eventId,
                    bookingCode: bookingCode,
                    parentId: null,
                    ...(ktpUrl ? { ktpUrl } : {}),
                    ...(kkUrl ? { kkUrl } : {}),
                }
            });
            primaryRegistrantId = mainReg.id;

            // Create Family Members
            for (let i = 0; i < additionalPassengers.length; i++) {
                const pax = additionalPassengers[i];
                const paxData: any = {
                    nama: pax.nama,
                    nik: pax.nik,
                    phone: phone, // Inherit phone
                    tujuan: tujuan, // Inherit tujuan
                    alamat_saat_ini: alamat_saat_ini, // Inherit address
                    // @ts-ignore
                    jenisKelamin: pax.jenisKelamin,
                    hubungan: pax.hubungan || 'Kerabat',
                    status: 'Pending',
                    eventId: eventId,
                    bookingCode: bookingCode,
                    parentId: primaryRegistrantId
                };

                const paxKtpFile = formData.get(`pax_${i}_ktpFile`) as File | null;
                if (paxKtpFile && paxKtpFile.size > 0) {
                    const fileExt = paxKtpFile.type === 'application/pdf' ? 'pdf' : (paxKtpFile.type.split('/')[1] === 'jpeg' ? 'jpg' : paxKtpFile.type.split('/')[1]);
                    const fileName = `ktp_${pax.nik}_${eventId}_${Math.random().toString(36).substring(7)}.${fileExt}`;
                    const { error: uploadError } = await supabaseAdmin.storage.from('documents').upload(`ktp/${fileName}`, paxKtpFile, { contentType: paxKtpFile.type, upsert: false });
                    if (!uploadError) paxData.ktpUrl = `ktp/${fileName}`;
                    else console.error("Family KTP Upload Error", uploadError);
                }

                await (tx.registrant as any).create({ data: paxData });
            }
        });

        revalidatePath('/admin');
        return { success: true, message: 'Data berhasil disimpan.' };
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
        const jenisKelamin = formData.get('jenisKelamin') as string;

        // Handle Passengers JSON
        const passengersJson = formData.get('passengers') as string;
        let incomingPassengers: any[] = [];
        try {
            if (passengersJson) {
                incomingPassengers = JSON.parse(passengersJson);
            }
        } catch (e) {
            console.error("JSON Parse Error", e);
        }

        // Fetch existing to get group context
        const mainRegistrant = await prisma.registrant.findUnique({
            where: { id },
            include: { event: true }
        });

        if (!mainRegistrant) {
            return { success: false, message: 'Data tidak ditemukan.' };
        }

        // Handle File Uploads (Main)
        const ktpFile = formData.get('ktpFile') as File | null;
        let ktpUrl = undefined;
        if (ktpFile && ktpFile.size > 0) {
            const fileExt = ktpFile.type === 'application/pdf' ? 'pdf' : (ktpFile.type.split('/')[1] === 'jpeg' ? 'jpg' : ktpFile.type.split('/')[1]);
            const fileName = `ktp_${nik}_${mainRegistrant.eventId}_${Math.random().toString(36).substring(7)}.${fileExt}`;
            const { error: uploadError } = await supabaseAdmin.storage.from('documents').upload(`ktp/${fileName}`, ktpFile, { contentType: ktpFile.type, upsert: false });
            if (!uploadError) ktpUrl = `ktp/${fileName}`;
            else console.error("KTP Upload Error", uploadError);
        }

        const kkFile = formData.get('kkFile') as File | null;
        let kkUrl = undefined;
        if (kkFile && kkFile.size > 0) {
            const fileExt = kkFile.type === 'application/pdf' ? 'pdf' : (kkFile.type.split('/')[1] === 'jpeg' ? 'jpg' : kkFile.type.split('/')[1]);
            const fileName = `kk_${nik}_${mainRegistrant.eventId}_${Math.random().toString(36).substring(7)}.${fileExt}`;
            const { error: uploadError } = await supabaseAdmin.storage.from('documents').upload(`kk/${fileName}`, kkFile, { contentType: kkFile.type, upsert: false });
            if (!uploadError) kkUrl = `kk/${fileName}`;
            else console.error("KK Upload Error", uploadError);
        }

        // Transaction for Main and Family Updates
        await prisma.$transaction(async (tx) => {
            // 1. Update Main Registrant
            await (tx.registrant as any).update({
                where: { id },
                // @ts-ignore
                data: {
                    nama,
                    nik,
                    phone,
                    tujuan,
                    asal: formData.get('asal') as string, // Added asal
                    status,
                    alamat_saat_ini,
                    hubungan: hubungan || 'Kepala Keluarga',
                    jenisKelamin,
                    tempat_lahir,
                    tanggal_lahir: tanggal_lahir_str ? new Date(tanggal_lahir_str) : null,
                    ...(ktpUrl ? { ktpUrl } : {}),
                    ...(kkUrl ? { kkUrl } : {}),
                }
            });

            // 2. Sync Family Members
            // Get current ones in DB
            const existingFamily = await tx.registrant.findMany({
                where: { parentId: id }
            });

            const existingIds = existingFamily.map(f => f.id);
            const incomingIds = incomingPassengers.filter(p => p.id).map(p => p.id);

            // a. Delete members not in incoming list
            const toDelete = existingIds.filter(eid => !incomingIds.includes(eid));
            if (toDelete.length > 0) {
                await tx.registrant.deleteMany({
                    where: { id: { in: toDelete } }
                });
            }

            // b. Update/Create incoming members
            for (let i = 0; i < incomingPassengers.length; i++) {
                const pax = incomingPassengers[i];
                const paxData: any = {
                    nama: pax.nama,
                    nik: pax.nik,
                    jenisKelamin: pax.jenisKelamin,
                    hubungan: pax.hubungan || 'Kerabat',
                    phone: phone, // Sync phone
                    tujuan: tujuan, // Sync tujuan
                    alamat_saat_ini: alamat_saat_ini, // Sync address
                    status: status, // Sync status with main
                    eventId: mainRegistrant.eventId,
                    bookingCode: mainRegistrant.bookingCode,
                    parentId: id,
                };

                const paxKtpFile = formData.get(`pax_${i}_ktpFile`) as File | null;
                if (paxKtpFile && paxKtpFile.size > 0) {
                    const fileExt = paxKtpFile.type === 'application/pdf' ? 'pdf' : (paxKtpFile.type.split('/')[1] === 'jpeg' ? 'jpg' : paxKtpFile.type.split('/')[1]);
                    const fileName = `ktp_${pax.nik}_${mainRegistrant.eventId}_${Math.random().toString(36).substring(7)}.${fileExt}`;
                    const { error: uploadError } = await supabaseAdmin.storage.from('documents').upload(`ktp/${fileName}`, paxKtpFile, { contentType: paxKtpFile.type, upsert: false });
                    if (!uploadError) paxData.ktpUrl = `ktp/${fileName}`;
                    else console.error("Family KTP Upload Error", uploadError);
                }

                if (pax.id) {
                    await (tx.registrant as any).update({
                        where: { id: pax.id },
                        data: paxData
                    });
                } else {
                    await (tx.registrant as any).create({
                        data: paxData
                    });
                }
            }

            // 3. Propagate Status to any missed group members (by booking code if needed)
            if (mainRegistrant.bookingCode) {
                await tx.registrant.updateMany({
                    where: { bookingCode: mainRegistrant.bookingCode },
                    data: { status }
                });
            }
        });

        // 4. Auto-Assign Bus if Approved (Post-Transaction)
        if (status === 'Approved') {
            const allMembers = await prisma.registrant.findMany({
                where: { bookingCode: mainRegistrant.bookingCode }
            });

            for (const member of allMembers) {
                await assignBusToRegistrant(member.id, member.tujuan);
            }
        }

        revalidatePath('/admin');
        return { success: true, message: 'Data pemudik dan keluarga berhasil diperbarui.' };
    } catch (error) {
        console.error("Update Registrant Admin Error:", error);
        return { success: false, message: 'Gagal memperbarui data pemudik.' };
    }
}
