'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// schemas
const eventSchema = z.object({
    name: z.string().min(3),
    startDate: z.string().transform(str => new Date(str)),
    endDate: z.string().transform(str => new Date(str)),
    cancellationDeadline: z.string().optional().transform(str => str ? new Date(str) : null),
    departureDate: z.string().optional().transform(str => str ? new Date(str) : null),
    isActive: z.boolean().optional(),
});

const destinationSchema = z.object({
    name: z.string().min(2),
    quota: z.number().min(1),
    eventId: z.number()
});

export async function createEvent(prevState: any, formData: FormData) {
    try {
        const rawData = {
            name: formData.get('name'),
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate'),
            cancellationDeadline: formData.get('cancellationDeadline') || undefined,
            departureDate: formData.get('departureDate') || undefined,
            isActive: formData.get('isActive') === 'on'
        };

        const validation = eventSchema.safeParse(rawData);
        if (!validation.success) {
            return { success: false, message: validation.error.issues[0].message };
        }

        if (validation.data.isActive) {
            // Deactivate other events if this one is active
            await prisma.event.updateMany({
                where: { isActive: true },
                data: { isActive: false }
            });
        }

        await prisma.event.create({
            data: validation.data
        });

        revalidatePath('/admin');
        return { success: true, message: "Event berhasil dibuat" };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Gagal membuat event" };
    }
}

export async function toggleEventStatus(id: number, isActive: boolean) {
    try {
        if (isActive) {
            await prisma.event.updateMany({
                where: { isActive: true },
                data: { isActive: false }
            });
        }

        await prisma.event.update({
            where: { id },
            data: { isActive }
        });

        revalidatePath('/admin');
        return { success: true };
    } catch (e) {
        return { success: false, message: "Gagal update status" };
    }
}

export async function addDestination(prevState: any, formData: FormData) {
    try {
        const rawData = {
            name: formData.get('name'),
            quota: parseInt(formData.get('quota') as string),
            eventId: parseInt(formData.get('eventId') as string)
        };

        const validation = destinationSchema.safeParse(rawData);
        if (!validation.success) {
            return { success: false, message: validation.error.issues[0].message };
        }

        await prisma.destination.create({
            data: validation.data
        });

        revalidatePath('/admin');
        return { success: true, message: "Tujuan berhasil ditambahkan" };
    } catch (e) {
        return { success: false, message: "Gagal menambah tujuan" };
    }
}

export async function updateQuota(id: number, quota: number) {
    try {
        await prisma.destination.update({
            where: { id },
            data: { quota }
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (e) {
        return { success: false, message: "Gagal update kuota" };
    }
}

export async function getEventsAdmin() {
    try {
        const events = await prisma.event.findMany({
            include: {
                destinations: {
                    include: {
                        buses: true
                    },
                    orderBy: { name: 'asc' }
                },
                _count: {
                    select: { registrants: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        // Enrich events with destination usage
        const enrichedEvents = await Promise.all(events.map(async (event) => {
            // Group registrants by destination for this event
            // filtering out Rejected
            const usage = await prisma.registrant.groupBy({
                by: ['tujuan'],
                where: {
                    eventId: event.id,
                    status: {
                        not: 'Rejected'
                    }
                },
                _count: {
                    _all: true
                }
            });

            // Map usage to destinations
            const destinationsWithUsage = event.destinations.map((dest: any) => {
                const found = usage.find(u => u.tujuan === dest.name);
                const used = (found?._count as any)?._all || 0;
                // Calculate bus capacity (Real Capacity)
                const busCapacity = dest.buses?.reduce((sum: number, bus: any) => sum + bus.seats, 0) || 0;

                return {
                    ...dest,
                    used,
                    remaining: dest.quota - used,
                    busCapacity,
                    percentage: Math.min(100, Math.round((used / dest.quota) * 100))
                };
            });

            return {
                ...event,
                destinations: destinationsWithUsage
            };
        }));

        return enrichedEvents;
    } catch (e) {
        console.error("Error fetching events:", e);
        return [];
    }
}

// ========== INITIALIZE OFFICIAL DESTINATIONS ==========
const OFFICIAL_DESTINATIONS = [
    { name: "Morowali (Bungku)", quota: 145 },
    { name: "Luwuk", quota: 211 },
    { name: "Toli-Toli", quota: 160 },
    { name: "Ampana", quota: 130 },
    { name: "Poso", quota: 76 },
    { name: "Buol", quota: 117 },
    { name: "Morowali Utara", quota: 27 },
    { name: "Kota Raya (Parimo)", quota: 28 },
    { name: "Tentena", quota: 10 },
];

export async function initializeOfficialDestinations(eventId: number) {
    try {
        const existing = await prisma.destination.findMany({ where: { eventId } });
        const existingNames = new Set(existing.map(d => d.name));

        const toCreate = OFFICIAL_DESTINATIONS.filter(d => !existingNames.has(d.name));

        if (toCreate.length > 0) {
            await prisma.destination.createMany({
                data: toCreate.map(d => ({
                    name: d.name,
                    quota: d.quota,
                    eventId: eventId
                }))
            });
        }

        revalidatePath('/admin');
        return { success: true, message: `${toCreate.length} tujuan resmi berhasil ditambahkan.` };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Gagal inisialisasi tujuan." };
    }
}

// ========== UPDATE EVENT ==========
export async function updateEvent(id: number, formData: FormData) {
    try {
        const rawData = {
            name: formData.get('name'),
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate'),
            isActive: formData.get('isActive') === 'on'
        };

        const validation = eventSchema.safeParse(rawData);
        if (!validation.success) {
            return { success: false, message: validation.error.issues[0].message };
        }

        if (validation.data.isActive) {
            // Deactivate other events if this one becomes active
            await prisma.event.updateMany({
                where: { isActive: true, id: { not: id } },
                data: { isActive: false }
            });
        }

        await prisma.event.update({
            where: { id },
            data: validation.data
        });

        revalidatePath('/admin');
        return { success: true, message: "Event berhasil diperbarui" };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Gagal memperbarui event" };
    }
}

// ========== DELETE EVENT ==========
export async function deleteEvent(id: number) {
    try {
        // First delete all destinations for this event
        await prisma.destination.deleteMany({
            where: { eventId: id }
        });

        // Then delete the event
        await prisma.event.delete({
            where: { id }
        });

        revalidatePath('/admin');
        return { success: true, message: "Event berhasil dihapus" };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Gagal menghapus event. Pastikan tidak ada pendaftar terkait." };
    }
}

// ========== UPDATE DESTINATION ==========
export async function updateDestination(id: number, formData: FormData) {
    try {
        const name = formData.get('name') as string;
        const quota = parseInt(formData.get('quota') as string);

        if (!name || name.length < 2) {
            return { success: false, message: "Nama tujuan minimal 2 karakter" };
        }
        if (!quota || quota < 1) {
            return { success: false, message: "Kuota minimal 1" };
        }

        await prisma.destination.update({
            where: { id },
            data: { name, quota }
        });

        revalidatePath('/admin');
        return { success: true, message: "Tujuan berhasil diperbarui" };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Gagal memperbarui tujuan" };
    }
}

// ========== DELETE DESTINATION ==========
export async function deleteDestination(id: number) {
    try {
        await prisma.destination.delete({
            where: { id }
        });

        revalidatePath('/admin');
        return { success: true, message: "Tujuan berhasil dihapus" };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Gagal menghapus tujuan" };
    }
}

