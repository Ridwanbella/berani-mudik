'use server';

import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const checkStatusSchema = z.object({
    nik: z.string().length(16, "NIK harus 16 digit"),
    phone: z.string().min(10, "Nomor HP tidak valid"),
});

export async function checkStatus(prevState: any, formData: FormData) {
    const rawData = {
        nik: formData.get('nik') as string,
        phone: formData.get('phone') as string,
    };

    const validation = checkStatusSchema.safeParse(rawData);

    if (!validation.success) {
        return {
            success: false,
            message: validation.error.issues[0].message,
        };
    }

    const { nik, phone } = validation.data;

    try {
        const registrant = await prisma.registrant.findFirst({
            where: {
                nik: nik,
                phone: phone,
            },
            select: {
                nama: true,
                tujuan: true,
                status: true,
                createdAt: true,
                kategori: true,
            }
        });

        if (!registrant) {
            return {
                success: false,
                message: "Data pendaftaran tidak ditemukan. Mohon cek kembali NIK dan Nomor HP Anda.",
            };
        }

        return {
            success: true,
            data: registrant,
        };

    } catch (error) {
        console.error("Check Status Error:", error);
        return {
            success: false,
            message: "Terjadi kesalahan sistem. Silakan coba lagi.",
        };
    }
}
