'use server';

import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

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
        // Find latest registration
        const registrant = await prisma.registrant.findFirst({
            where: {
                nik: nik,
                phone: phone,
            },
            include: {
                event: true,
                bus: true // Include Bus info too
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        if (!registrant) {
            return {
                success: false,
                message: "Data pendaftaran tidak ditemukan. Mohon cek kembali NIK dan Nomor HP Anda.",
            };
        }

        // Find Group Members (Same Booking Code)
        let groupMembers: any[] = [];
        if (registrant.bookingCode) {
            groupMembers = await prisma.registrant.findMany({
                where: {
                    bookingCode: registrant.bookingCode,
                    id: { not: registrant.id } // Exclude self
                },
                include: {
                    bus: true
                },
                orderBy: {
                    createdAt: 'asc'
                }
            });
        }

        return {
            success: true,
            data: {
                ...registrant,
                groupMembers
            },
        };

    } catch (error) {
        console.error("Check Status Error:", error);
        return {
            success: false,
            message: "Terjadi kesalahan sistem. Silakan coba lagi.",
        };
    }
}

export async function cancelRegistration(registrantId: string, nik: string) {
    if (!registrantId || !nik) return { success: false, message: "Invalid Request" };

    try {
        const registrant = await prisma.registrant.findUnique({
            where: { id: registrantId },
            include: { event: true }
        });

        if (!registrant || registrant.nik !== nik) {
            return { success: false, message: "Data tidak ditemukan atau NIK tidak cocok." };
        }

        if (registrant.status === 'Cancelled') {
            return { success: false, message: "Tiket sudah dibatalkan sebelumnya." };
        }

        // Check Cancellation Deadline
        if (registrant.event && registrant.event.cancellationDeadline) {
            if (new Date() > new Date(registrant.event.cancellationDeadline)) {
                return {
                    success: false,
                    message: "Maaf, batas waktu pembatalan (Deadline) sudah terlewati. Anda tidak dapat membatalkan tiket."
                };
            }
        }

        await prisma.registrant.update({
            where: { id: registrantId },
            data: { status: 'Cancelled' }
        });

        revalidatePath('/cek-status'); // Revalidate but since it useActionState might not update UI immediately unless re-fetched

        return { success: true, message: "Tiket berhasil dibatalkan." };

    } catch (error) {
        console.error("Cancel Error:", error);
        return { success: false, message: "Gagal membatalkan tiket." };
    }
}
