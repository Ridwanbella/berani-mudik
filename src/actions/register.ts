'use server';

import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { revalidatePath } from 'next/cache';

const registerSchema = z.object({
    nik: z.string().length(16, "NIK harus 16 digit"),
    nama: z.string().min(3, "Nama sesuai KTP"),
    tempat_lahir: z.string().min(3, "Tempat lahir wajib diisi"),
    tanggal_lahir: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal lahir tidak valid"),
    phone: z.string().min(10, "Nomor WhatsApp aktif"),
    tujuan: z.string().min(1, "Pilih tujuan mudik"),
    alamat_saat_ini: z.string().min(10, "Alamat domisili min. 10 karakter"),
    jenisKelamin: z.enum(["Laki-laki", "Perempuan"], { message: "Pilih jenis kelamin" }),
    syaratOk: z.boolean().refine(val => val === true, { message: "Wajib menyetujui syarat & ketentuan" }),
});

export async function checkNikAvailability(nik: string, eventId?: number) {
    if (!nik || nik.length !== 16) return { available: false, message: "NIK tidak valid" };

    try {
        let activeEventId = eventId;
        if (!activeEventId) {
            const event = await prisma.event.findFirst({ where: { isActive: true } });
            if (!event) return { available: false, message: "Tidak ada event aktif" };
            activeEventId = event.id;
        }

        const existing = await prisma.registrant.findFirst({
            where: {
                nik: nik,
                eventId: activeEventId
            },
            select: {
                nama: true,
                hubungan: true
            } as any
        }) as any;

        if (existing) {
            const hubungan = existing.hubungan as string;

            // Determine the role description with specific relationship
            let roleDescription = '';
            if (hubungan === 'Kepala Keluarga') {
                roleDescription = 'Pendaftar Utama';
            } else {
                roleDescription = `Anggota Keluarga (${hubungan})`;
            }

            return {
                available: false,
                message: `NIK sudah terdaftar sebagai ${roleDescription}`
            };
        }

        return {
            available: true,
            message: "NIK tersedia"
        };
    } catch (e) {
        return { available: false, message: "Gagal mengecek NIK" };
    }
}

export async function submitRegistration(prevState: any, formData: FormData) {
    // 🛡️ SECURITY: Honeypot check (Bots often fill every field)
    const hp = formData.get('_hp');
    if (hp) {
        console.warn("Security: Honeypot triggered");
        return { success: false, message: "Akses ditolak." };
    }

    const rawData = {
        nik: formData.get('nik')?.toString().trim(),
        nama: formData.get('nama')?.toString().trim(),
        tempat_lahir: formData.get('tempat_lahir')?.toString().trim(),
        tanggal_lahir: formData.get('tanggal_lahir')?.toString().trim(),
        jenisKelamin: formData.get('jenisKelamin')?.toString().trim(),
        phone: formData.get('phone')?.toString().trim(),
        tujuan: formData.get('tujuan')?.toString().trim(),
        alamat_saat_ini: formData.get('alamat_saat_ini')?.toString().trim(),
        eventId: formData.get('eventId'),
        syaratOk: formData.get('syaratOk') === 'on',
        passengersJSON: formData.get('passengers'),
    };

    const ktpFile = formData.get('ktpFile') as File | null;

    // 1. Schema Validation
    const validation = registerSchema.safeParse(rawData);
    if (!validation.success) {
        return {
            success: false,
            message: "Validasi gagal. Mohon periksa kembali data Anda.",
            errors: validation.error.flatten().fieldErrors,
        };
    }

    const { nik, nama, tempat_lahir, tanggal_lahir, jenisKelamin, phone, tujuan, alamat_saat_ini } = validation.data;
    const eventIdInput = rawData.eventId ? parseInt(rawData.eventId.toString()) : null;

    // 2. Parse Additional Passengers
    let additionalPassengers: any[] = [];
    try {
        if (rawData.passengersJSON) {
            additionalPassengers = JSON.parse(rawData.passengersJSON.toString());
        }
    } catch (e) {
        return { success: false, message: "Struktur data keluarga tidak valid." };
    }

    // 3. Combine & Internal Duplication Check
    const allPassengers = [
        { nik, nama, jenisKelamin, isMain: true, hubungan: "Kepala Keluarga" },
        ...additionalPassengers.map(p => ({ ...p, isMain: false }))
    ];

    const niks = allPassengers.map(p => p.nik);
    if (new Set(niks).size !== niks.length) {
        return { success: false, message: "Terdapat NIK ganda dalam satu pendaftaran." };
    }

    try {
        // 4. Determine Active Event
        let activeEvent = await prisma.event.findFirst({
            where: eventIdInput ? { id: eventIdInput } : { isActive: true },
            include: { destinations: true }
        });

        if (!activeEvent || !activeEvent.isActive) {
            return { success: false, message: "Pendaftaran saat ini sedang ditutup." };
        }

        // 5. Global Database Duplicate Check (Strict)
        const existingRegistrants = await prisma.registrant.findMany({
            where: {
                eventId: activeEvent.id,
                nik: { in: niks }
            },
            select: { nik: true, nama: true }
        });

        if (existingRegistrants.length > 0) {
            const names = existingRegistrants.map(r => r.nama).join(', ');
            return {
                success: false,
                message: `NIK pendaftar (${names}) sudah terdaftar di sistem.`,
            };
        }

        // 6. Strict Quota Check (Whole Group)
        const destination = activeEvent.destinations.find(d => d.name === tujuan);
        const totalToRegister = allPassengers.length;

        if (!destination) {
            return { success: false, message: "Tujuan tidak valid." };
        }

        const currentUsage = await prisma.registrant.count({
            where: {
                eventId: activeEvent.id,
                tujuan: tujuan,
                status: { not: 'Rejected' }
            }
        });

        const remainingQuota = destination.quota - currentUsage;

        if (remainingQuota < totalToRegister) {
            return {
                success: false,
                message: `Kuota tujuan ${tujuan} telah habis atau tidak cukup untuk ${totalToRegister} orang (Sisa: ${remainingQuota}).`
            };
        }

        // 7. Handle File Upload (Main Only)
        let ktpUrl = null;
        if (ktpFile && ktpFile.size > 0) {
            // Strict MIME Type check for security (Malware prevention)
            const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
            if (!allowedTypes.includes(ktpFile.type)) {
                return { success: false, message: "Tipe file tidak diizinkan. Gunakan JPG, PNG, atau PDF." };
            }

            // Size limit check (max 5MB)
            if (ktpFile.size > 5 * 1024 * 1024) {
                return { success: false, message: "Ukuran file terlalu besar. Maksimal 5MB." };
            }

            const fileExt = ktpFile.type === 'application/pdf' ? 'pdf' : (ktpFile.type.split('/')[1] === 'jpeg' ? 'jpg' : ktpFile.type.split('/')[1]);
            // Generate unguessable filename to prevent enumeration
            const fileName = `ktp_${nik}_${activeEvent.id}_${Math.random().toString(36).substring(7)}.${fileExt}`;

            const { error: uploadError } = await supabaseAdmin.storage
                .from('documents')
                .upload(`ktp/${fileName}`, ktpFile, {
                    contentType: ktpFile.type,
                    upsert: false
                });

            if (uploadError) {
                console.error("Upload Error:", uploadError);
                return { success: false, message: "Gagal mengunggah file KTP. Silakan coba lagi." };
            }

            ktpUrl = `ktp/${fileName}`;
        }

        // 8. Execute Database Transaction
        const randomDigits = Math.floor(1000 + Math.random() * 9000);
        const bookingCode = `BM26-${randomDigits}`;

        await prisma.$transaction(async (tx) => {
            let primaryRegistrantId: string | undefined = undefined;

            const sortedPassengers = [...allPassengers].sort((a, b) => (a.isMain ? -1 : 1));

            for (const pax of sortedPassengers) {
                const data: any = {
                    nik: pax.nik,
                    nama: pax.nama,
                    jenisKelamin: pax.jenisKelamin,
                    phone: phone,
                    tujuan: tujuan,
                    eventId: activeEvent!.id,
                    bookingCode: bookingCode,
                    status: 'Pending',
                    alamat_saat_ini: alamat_saat_ini,
                    hubungan: pax.hubungan || "Kerabat",
                    parentId: pax.isMain ? null : primaryRegistrantId
                };

                if (pax.isMain) {
                    data.ktpUrl = ktpUrl;
                    data.tempat_lahir = tempat_lahir;
                    data.tanggal_lahir = new Date(tanggal_lahir);
                }

                const created = await tx.registrant.create({ data });
                if (pax.isMain) primaryRegistrantId = created.id;
            }
        });

        revalidatePath('/admin');
        return {
            success: true,
            message: "Pendaftaran berhasil!",
            data: { bookingCode, passengerCount: allPassengers.length }
        };

    } catch (error) {
        console.error("Submit Error:", error);
        return { success: false, message: "Gagal memproses pendaftaran. Silakan coba lagi." };
    }
}
