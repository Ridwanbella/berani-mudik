'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { RoutingService } from '@/lib/services/routingService';
import { serializeForClient } from '@/lib/utils';

// --- Validation Schemas ---
const locationSchema = z.object({
    name: z.string().min(2),
    city: z.string().optional(),
    region: z.string().optional(),
    code: z.string().min(2).optional(),
});

const transportGroupSchema = z.object({
    name: z.string().min(2),
    type: z.string().min(2),
});

const routeSchema = z.object({
    originId: z.number(),
    destinationId: z.number(),
    transportGroupId: z.number(), // Required
    capacityTotal: z.number().min(0), // Replaces quota
    price: z.number().min(0),
    duration: z.number().min(0).optional().nullable(),
    isActive: z.boolean().optional(),
    eventId: z.number(), // Required
});

// --- Location Actions ---
export async function getLocations() {
    try {
        return await prisma.destination.findMany({
            orderBy: { name: 'asc' }
        });
    } catch (error) {
        console.error("Error getting locations:", error);
        return [];
    }
}

export async function createLocation(data: { name: string; city?: string; region?: string; code?: string; eventId: number }) {
    try {
        const code = data.code?.trim() || undefined;
        await prisma.destination.create({
            data: {
                name: data.name,
                city: data.city,
                region: data.region,
                code: code,
                eventId: data.eventId,
                quota: 0
            }
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal membuat lokasi" };
    }
}

export async function updateLocation(id: number, data: { name: string; city?: string; region?: string; code?: string }) {
    try {
        const code = data.code?.trim() || undefined;
        await prisma.destination.update({
            where: { id },
            data: {
                name: data.name,
                city: data.city,
                region: data.region,
                code: code,
            }
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal update lokasi" };
    }
}

export async function deleteLocation(id: number) {
    try {
        await prisma.destination.delete({ where: { id } });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal hapus. Lokasi digunakan." };
    }
}

// --- Transport Group Actions ---
export async function getTransportGroups() {
    try {
        return await prisma.transportGroup.findMany({
            include: { buses: { orderBy: { name: 'asc' } } },
            orderBy: { name: 'asc' }
        });
    } catch (error) {
        return [];
    }
}

export async function createTransportGroup(data: { name: string; type: string }) {
    try {
        const validation = transportGroupSchema.safeParse(data);
        if (!validation.success) return { success: false, message: "Data tidak valid" };
        await prisma.transportGroup.create({ data: validation.data });
        revalidatePath('/admin');
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (e: any) {
        console.error("Create Group Error:", e);
        return { success: false, message: "Gagal membuat grup: " + (e.message || String(e)) };
    }
}

export async function updateTransportGroup(id: number, data: { name: string; type: string }) {
    try {
        const validation = transportGroupSchema.safeParse(data);
        if (!validation.success) return { success: false, message: "Data tidak valid" };
        await prisma.transportGroup.update({
            where: { id },
            data: validation.data
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (e) {
        return { success: false, message: "Gagal update grup" };
    }
}

export async function deleteTransportGroup(id: number) {
    try {
        // Hapus semua bus yang terkait dengan armada ini agar bisa dihapus
        await prisma.bus.deleteMany({ where: { transportGroupId: id } });

        // Hapus armada
        await prisma.transportGroup.delete({ where: { id } });
        revalidatePath('/admin');
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (e: any) {
        console.error("Delete Group Error:", e);
        return { success: false, message: "Gagal hapus armada, pastikan armada ini tidak sedang digunakan pada rute aktif." };
    }
}

// --- Bus Actions ---
export async function createBus(data: { name: string; nopol: string; seats: number; transportGroupId: number; destinationId?: number }) {
    try {
        await prisma.bus.create({
            data: {
                name: data.name,
                nopol: data.nopol,
                seats: data.seats,
                transportGroupId: data.transportGroupId,
                // Do NOT default to 1 — leave null if no destination provided
                destinationId: data.destinationId || undefined,
                status: 'Aktif',
            }
        });
        revalidatePath('/admin');
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (e: any) {
        console.error('[createBus] Error:', e?.code, e?.message);
        if (e?.code === 'P2002') return { success: false, message: `Identitas '${data.nopol}' sudah terdaftar. Gunakan nama/nomor lain.` };
        if (e?.code === 'P2003') return { success: false, message: 'Grup armada tidak ditemukan. Pastikan armada sudah dibuat.' };
        return { success: false, message: `Gagal menambah unit: ${e?.message || 'Error tidak diketahui'}` };
    }
}

export async function updateBus(id: number, data: { name: string; nopol: string; seats: number; transportGroupId: number; destinationId?: number }) {
    try {
        await prisma.bus.update({
            where: { id },
            data: {
                name: data.name,
                nopol: data.nopol,
                seats: data.seats,
                transportGroupId: data.transportGroupId,
                // Do NOT default to 1
                destinationId: data.destinationId || undefined,
            }
        });
        revalidatePath('/admin');
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (e: any) {
        console.error('[updateBus] Error:', e?.code, e?.message);
        if (e?.code === 'P2002') return { success: false, message: `Identitas '${data.nopol}' sudah terdaftar. Gunakan nama/nomor lain.` };
        return { success: false, message: `Gagal update unit: ${e?.message || 'Error tidak diketahui'}` };
    }
}

export async function deleteBus(id: number) {
    try {
        // Lepaskan relasi bus dari rute agar bus bisa dihapus
        await prisma.route.updateMany({
            where: { busId: id },
            data: { busId: null }
        });

        await prisma.bus.delete({ where: { id } });
        revalidatePath('/admin');
        revalidatePath('/admin/armada');
        return { success: true };
    } catch (e: any) {
        console.error("Delete Bus Error:", e);
        return { success: false, message: "Gagal hapus bus. Pastikan bus ini tidak terkait data penting lainnya." };
    }
}


// --- Route Actions ---
export async function getRoutes(eventId?: number, onlyActive: boolean = false) {
    try {
        const whereClause = {
            ...(eventId ? { eventId } : {}),
            ...(onlyActive ? { isActive: true } : {})
        };
        const routes = await prisma.route.findMany({
            where: whereClause,
            include: {
                origin: true,
                destination: true,
                transportGroup: true,
                bus: true
            },
            orderBy: { origin: { name: 'asc' } }
        });
        return serializeForClient(routes);
    } catch (e) {
        return [];
    }
}

export async function upsertRoute(data: {
    id?: number;
    originId: number;
    destinationId: number;
    transportGroupId: number;
    capacityTotal?: number;
    price?: number;
    duration?: number | null;
    departureDate?: Date | null;
    departurePoint?: string | null;
    isActive?: boolean;
    eventId: number;
    busId?: number | null;
    busIds?: number[];
}) {
    try {
        const defaults = {
            price: data.price || 0,
            duration: data.duration || 0,
            isActive: data.isActive !== undefined ? data.isActive : true,
            departureDate: data.departureDate,
            departurePoint: data.departurePoint || null
        };

        if (data.id) {
            // Update Logic
            let finalCapacity = data.capacityTotal || 0;

            // If bus is being changed/set, we should probably update capacity?
            // But usually update only changes specific fields. 
            // If busId is provided, let's look it up? 
            // For simplicity, if busId is changing, we update capacity.
            if (data.busId) {
                const bus = await prisma.bus.findUnique({ where: { id: data.busId } });
                if (bus) finalCapacity = bus.seats;
            }

            await prisma.route.update({
                where: { id: data.id },
                data: {
                    originId: data.originId,
                    destinationId: data.destinationId,
                    transportGroupId: data.transportGroupId,
                    capacityTotal: finalCapacity,
                    quota: finalCapacity,
                    price: defaults.price,
                    duration: defaults.duration,
                    departureDate: defaults.departureDate,
                    departurePoint: defaults.departurePoint,
                    isActive: defaults.isActive,
                    eventId: data.eventId,
                    busId: data.busId
                }
            });
        } else {
            // Create Logic
            if (data.busIds && data.busIds.length > 0) {
                // Batch Creation: Fetch all selected buses
                const buses = await prisma.bus.findMany({
                    where: { id: { in: data.busIds } }
                });

                for (const busId of data.busIds) {
                    const bus = buses.find(b => b.id === busId);
                    const busCapacity = bus ? bus.seats : (data.capacityTotal || 0);

                    const routeData = {
                        originId: data.originId,
                        destinationId: data.destinationId,
                        transportGroupId: data.transportGroupId,
                        capacityTotal: busCapacity,
                        quota: busCapacity,
                        price: defaults.price,
                        duration: defaults.duration,
                        departureDate: defaults.departureDate,
                        departurePoint: defaults.departurePoint,
                        isActive: defaults.isActive,
                        eventId: data.eventId,
                        busId: busId
                    };

                    // Use upsert to handle duplicate unique constraint gracefully
                    await prisma.route.upsert({
                        where: {
                            eventId_originId_destinationId_transportGroupId_busId: {
                                eventId: data.eventId,
                                originId: data.originId,
                                destinationId: data.destinationId,
                                transportGroupId: data.transportGroupId,
                                busId: busId
                            }
                        },
                        create: routeData,
                        update: {
                            capacityTotal: busCapacity,
                            quota: busCapacity,
                            price: defaults.price,
                            duration: defaults.duration,
                            departureDate: defaults.departureDate,
                            departurePoint: defaults.departurePoint,
                            isActive: defaults.isActive,
                        }
                    });
                }
            } else {
                // Single Create (Generic or Single Bus)
                let finalCapacity = data.capacityTotal || 0;
                if (data.busId) {
                    const bus = await prisma.bus.findUnique({ where: { id: data.busId } });
                    if (bus) finalCapacity = bus.seats;
                }

                const routeData = {
                    originId: data.originId,
                    destinationId: data.destinationId,
                    transportGroupId: data.transportGroupId,
                    capacityTotal: finalCapacity,
                    quota: finalCapacity,
                    price: defaults.price,
                    duration: defaults.duration,
                    departureDate: defaults.departureDate,
                    departurePoint: defaults.departurePoint,
                    isActive: defaults.isActive,
                    eventId: data.eventId,
                    busId: data.busId ?? null
                };

                // Check for existing route to handle unique constraint gracefully
                const existingRoute = await prisma.route.findFirst({
                    where: {
                        eventId: data.eventId,
                        originId: data.originId,
                        destinationId: data.destinationId,
                        transportGroupId: data.transportGroupId,
                        busId: data.busId ?? null
                    }
                });

                if (existingRoute) {
                    // Update existing route instead of throwing duplicate error
                    await prisma.route.update({
                        where: { id: existingRoute.id },
                        data: {
                            capacityTotal: finalCapacity,
                            quota: finalCapacity,
                            price: defaults.price,
                            duration: defaults.duration,
                            departureDate: defaults.departureDate,
                            departurePoint: defaults.departurePoint,
                            isActive: defaults.isActive,
                        }
                    });
                } else {
                    await prisma.route.create({ data: routeData });
                }
            }
        }
        // Auto-link routes to matching TripLines
        const { autoLinkRoutes } = await import('@/actions/tripline');
        await autoLinkRoutes(data.eventId);

        revalidatePath('/admin');
        return { success: true };
    } catch (e: any) {
        console.error('upsertRoute error:', e);
        return { success: false, message: e?.message || "Gagal simpan rute. Pastikan tidak duplikat." };
    }
}

export async function deleteRoute(id: number) {
    try {
        await prisma.route.delete({ where: { id } });
        revalidatePath('/admin');
        return { success: true };
    } catch (e) {
        return { success: false, message: "Gagal hapus rute." };
    }
}

export async function toggleRouteStatus(id: number, isActive: boolean) {
    try {
        await prisma.route.update({
            where: { id },
            data: { isActive }
        });
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, message: "Gagal update status rute" };
    }
}

export async function findRoutesAction(originId: number, destinationId: number, eventId: number) {
    try {
        const { primaryPaths, alternatives } = await RoutingService.findRoutesWithAlternatives(originId, destinationId, eventId);

        // Convert alternatives (single routes) to a path-like structure for the UI
        const alternativePaths = alternatives.map(route => ({
            segments: [route],
            totalPrice: Number(route.price),
            totalDuration: route.duration || 0,
            isFull: route.capacityUsed >= route.capacityTotal,
            isAlternative: true,
            lineName: (route as any).lineName
        }));

        return {
            success: true,
            routes: serializeForClient([...primaryPaths, ...alternativePaths])
        };
    } catch (error) {
        console.error("Error finding routes:", error);
        return { success: false, message: "Gagal mencari rute", routes: [] };
    }
}
