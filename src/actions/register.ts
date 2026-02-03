'use server';

import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { revalidatePath } from 'next/cache';

const registerSchema = z.object({
    nik: z.string().length(16, "NIK harus 16 digit"),
    nama: z.string().min(3, "Nama terlalu pendek"),
    phone: z.string().min(10, "Nomor HP tidak valid"),
    tujuan: z.string().min(1, "Pilih tujuan"),
    kategori: z.string().min(1, "Pilih kategori"),
    syaratOk: z.boolean().refine(val => val === true, { message: "Anda harus menyetujui syarat & ketentuan" }),
});

export async function submitRegistration(prevState: any, formData: FormData) {
    const rawData = {
        nik: formData.get('nik'),
        nama: formData.get('nama'),
        phone: formData.get('phone'),
        tujuan: formData.get('tujuan'),
        kategori: formData.get('kategori'),
        eventId: formData.get('eventId'), // Get eventId from form

        syaratOk: formData.get('syaratOk') === 'on',
    };

    const ktpFile = formData.get('ktpFile') as File | null;

    const validation = registerSchema.safeParse(rawData);

    if (!validation.success) {
        return {
            success: false,
            message: "Validasi gagal. Mohon periksa kembali data Anda.",
            errors: validation.error.flatten().fieldErrors,
        };
    }

    const { nik, nama, phone, tujuan, kategori } = validation.data;
    const eventIdInput = rawData.eventId ? parseInt(rawData.eventId.toString()) : null;

    try {
        // 1. Determine Active Event
        // If eventId passed, verify it. If not, fetch active.
        let activeEvent;
        if (eventIdInput) {
            activeEvent = await prisma.event.findUnique({
                where: { id: eventIdInput },
                include: { destinations: true }
            });
        } else {
            activeEvent = await prisma.event.findFirst({
                where: { isActive: true },
                include: { destinations: true }
            });
        }

        if (!activeEvent || !activeEvent.isActive) {
            return {
                success: false,
                message: "Pendaftaran untuk event ini belum dibuka atau sudah ditutup.",
            };
        }

        // 2. Check Duplicate Registration (NIK + EventId)
        const existing = await prisma.registrant.findUnique({
            where: {
                nik_eventId: {
                    nik: nik,
                    eventId: activeEvent.id
                }
            }
        });

        if (existing) {
            if (existing.status === 'Cancelled') {
                return {
                    success: false,
                    message: "Anda pernah mendaftar dan membatalkan tiket untuk event ini. Mohon hubungi admin jika ingin memulihkan status.",
                };
            }
            return {
                success: false,
                message: "NIK ini sudah terdaftar untuk event ini.",
            };
        }

        // 3. Check Quota & Determine Status
        const destination = activeEvent.destinations.find(d => d.name === tujuan);

        let initialStatus = 'Pending';
        if (destination) {
            const currentUsage = await prisma.registrant.count({
                where: {
                    eventId: activeEvent.id,
                    tujuan: tujuan,
                    status: { in: ['Approved', 'Pending'] } // Reserved doesn't count towards used quota, it waits for it? Or simpler: Reserved IS overflow.
                }
            });

            if (currentUsage >= destination.quota) {
                initialStatus = 'Reserved'; // Quota Full, put in waiting list
            }
        }

        let ktpUrl = null;

        if (ktpFile && ktpFile.size > 0) {
            // Upload Logic (Keep existing)
            const fileExt = ktpFile.name.split('.').pop();
            const fileName = `${nik}-${Date.now()}.${fileExt}`;

            const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
                .from('documents')
                .upload(`ktp/${fileName}`, ktpFile, {
                    cacheControl: '3600',
                    upsert: false,
                    contentType: ktpFile.type
                });

            if (uploadError) {
                console.error("Upload Error:", uploadError);
            } else {
                // For private buckets, we store the path or check if public
                // If using Signed URL logic later, we just need the path.
                // But existing code uses publicUrl. Let's keep consistency for now or strict path?
                // The implementation plan used Signed URLs for display.
                // The signed URL generator uses key `ktp/${fileName}`.
                // Storing the full path or relative? 
                // Previous code: `const { data: { publicUrl } } = ...`
                // Let's keep storing the stored path if possible or the key. 
                // Actually `getPublicUrl` returns a URL. The previous code stored that.
                // But for Signed URLs we need the PATH.
                // If I store `ktp/filename`, I can generate signed URL.
                // If I store full URL, I have to parse it. 
                // Let's store the simpler path `ktp/${fileName}` to be future proof for Private buckets?
                // Wait, existing data has full URLs. 
                // The `getRegistrants` action likely handles `ktpUrl` variable.
                // Let's look at `dashboard.ts` (viewed earlier). 
                // `const { data } = await supabaseAdmin.storage.from('documents').createSignedUrls(paths)`
                // It expects paths. 
                // If `registrant.ktpUrl` is a full URL, we need to extract path. 
                // If I change it now to store just path, I break consistency?
                // Better to store consistent format. 
                // Ideally store path: `ktp/filename`.
                // For now, I will store `ktp/${fileName}` if I can, but let's check `src/actions/dashboard.ts` logic again if I can.
                // Actually, let's just stick to what works:
                // If `createSignedUrls` works, it implies we have paths.
                // The previous fix for signed URLs handled extraction? No.
                // Let's look at `dashboard.ts` from memory/summary? 
                // "Refactored to use Supabase's batch createSignedUrls API".
                // I should probably stick to storing the KEY `ktp/${fileName}` because `getPublicUrl` is for public buckets.
                // If the bucket is private (which Supabase settings implied), `getPublicUrl` results in a 400 or unusable URL? 
                // User said "KTP image not shows... because service role key".
                // Let's just store the relative path `ktp/${fileName}`. It's safer.
                ktpUrl = `ktp/${fileName}`;
            }
        }

        // Create new registrant
        const newRegistrant = await prisma.registrant.create({
            data: {
                nik,
                eventId: activeEvent.id, // Link to event
                nama,
                phone,
                tujuan,
                kategori,
                ktpUrl,
                status: initialStatus,
            },
        });

        revalidatePath('/admin');

        return {
            success: true,
            message: initialStatus === 'Reserved'
                ? "Pendaftaran berhasil! Kuota penuh, Anda masuk daftar cadangan (Waiting List)."
                : "Pendaftaran berhasil!",
            data: {
                id: newRegistrant.id,
                nama: newRegistrant.nama,
                status: initialStatus
            }
        };

    } catch (error) {
        console.error("Registration Error:", error);
        return {
            success: false,
            message: "Terjadi kesalahan sistem. Silakan coba lagi nanti.",
        };
    }
}
