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

    try {
        // Check if NIK already registered
        const existing = await prisma.registrant.findUnique({
            where: { nik },
        });

        if (existing) {
            return {
                success: false,
                message: "NIK ini sudah terdaftar sebelumnya.",
            };
        }

        let ktpUrl = null;

        if (ktpFile && ktpFile.size > 0) {
            // Upload to Supabase Storage
            const fileExt = ktpFile.name.split('.').pop();
            const fileName = `${nik}-${Date.now()}.${fileExt}`;

            // Use supabaseAdmin to bypass RLS policies for upload
            const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
                .from('documents')
                .upload(`ktp/${fileName}`, ktpFile, {
                    cacheControl: '3600',
                    upsert: false,
                    contentType: ktpFile.type // Ensure correct content type for PDF viewing
                });

            if (uploadError) {
                console.error("Upload Error:", uploadError);
                // Continue without file or return error? Let's strictly require it if validation passed, 
                // but for now, if upload fails, we might want to alert key.
                // Assuming 'documents' bucket exists public/private.
            } else {
                const { data: { publicUrl } } = supabase.storage.from('documents').getPublicUrl(`ktp/${fileName}`);
                ktpUrl = publicUrl;
            }
        }

        // Create new registrant
        const newRegistrant = await prisma.registrant.create({
            data: {
                nik,
                nama,
                phone,
                tujuan,
                kategori,
                ktpUrl,
                status: 'Pending',
            },
        });

        revalidatePath('/admin');

        return {
            success: true,
            message: "Pendaftaran berhasil!",
            data: {
                id: newRegistrant.id,
                nama: newRegistrant.nama,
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
