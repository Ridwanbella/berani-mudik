'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getBuses(destinationId?: number) {
    try {
        const where = destinationId ? { destinationId } : {};
        const buses = await prisma.bus.findMany({
            where,
            include: {
                destination: true,
                _count: {
                    select: { registrants: true }
                }
            },
            orderBy: { name: 'asc' }
        });
        return buses;
    } catch (error) {
        console.error("Error getting buses:", error);
        return [];
    }
}

export async function createBus(data: { name: string; nopol: string; seats: number; destinationId: number }) {
    try {
        const bus = await prisma.bus.create({
            data: {
                name: data.name,
                nopol: data.nopol,
                seats: data.seats,
                destinationId: Number(data.destinationId)
            }
        });
        revalidatePath('/admin');
        return { success: true, bus };
    } catch (error) {
        console.error("Error creating bus:", error);
        return { success: false, error: 'Gagal membuat bus. Pastikan Nopol unik.' };
    }
}

export async function updateBus(id: number, data: { name: string; nopol: string; seats: number; destinationId: number }) {
    try {
        const bus = await prisma.bus.update({
            where: { id },
            data: {
                name: data.name,
                nopol: data.nopol,
                seats: data.seats,
                destinationId: Number(data.destinationId)
            }
        });
        revalidatePath('/admin');
        return { success: true, bus };
    } catch (error) {
        console.error("Error updating bus:", error);
        return { success: false, error: 'Gagal update bus.' };
    }
}

export async function deleteBus(id: number) {
    try {
        await prisma.bus.delete({
            where: { id }
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error("Error deleting bus:", error);
        return { success: false, error: 'Gagal menghapus bus. Mungkin ada penumpang.' };
    }
}
