import { prisma } from '@/lib/prisma';
import { RoutingService } from './routingService';
import { BookingStatus, Prisma } from '../generated-prisma';

export type BookingRequest = {
    nik: string;
    nama: string;
    phone: string;
    email?: string;
    asal?: string;
    tujuan: string;
    eventId: number;
    routeIds: number[];
    jenisKelamin: string;
    tanggal_lahir: Date;
    tempat_lahir: string;
    alamat_saat_ini: string;
    ktpUrl?: string;
    kkUrl?: string;
    hubungan?: string;
    parentId?: string; // For dependent bookings
    bookingCode?: string;
    isWaitingList?: boolean;
};

export class BookingService {
    /**
     * Create a new booking with transactional safety.
     * Verifies capacity for ALL segments before committing.
     */
    static async createBooking(data: BookingRequest) {
        return await prisma.$transaction(async (tx) => {
            return await this._createBookingInTx(tx, data);
        }, {
            maxWait: 10000,
            timeout: 20000
        });
    }

    /**
     * Create multiple bookings atomically.
     * Links subsequent bookings to the first one via parentId.
     */
    static async createGroupBooking(datas: BookingRequest[]) {
        return await prisma.$transaction(async (tx) => {
            if (datas.length === 0) return [];

            const results = [];
            // 1. Create Main Registrant
            const mainRegistrant = await this._createBookingInTx(tx, datas[0]);
            results.push(mainRegistrant);

            // 2. Create Family Members linked to Main
            for (let i = 1; i < datas.length; i++) {
                const memberData = {
                    ...datas[i],
                    parentId: mainRegistrant.id // Establish the link
                };
                results.push(await this._createBookingInTx(tx, memberData));
            }
            return results;
        }, {
            maxWait: 10000,
            timeout: 20000
        });
    }

    private static async _createBookingInTx(tx: Prisma.TransactionClient, data: BookingRequest) {
        // 1. Validate Route Sequence & Event Scope
        const isValid = await RoutingService.validateRouteSequence(data.routeIds, data.eventId);
        if (!isValid) {
            throw new Error("Rute tidak valid, tidak terhubung, atau tidak aktif.");
        }

        // 2. Capacity Check (Skipped for Waiting List)
        if (!data.isWaitingList) {
            for (const routeId of data.routeIds) {
                const result = await tx.$executeRaw`
                    UPDATE "Route" 
                    SET "capacityUsed" = "capacityUsed" + 1 
                    WHERE "id" = ${routeId} 
                      AND "capacityUsed" < "capacityTotal"
                      AND "isActive" = true
                `;

                if (result === 0) {
                    const route = await tx.route.findUnique({ where: { id: routeId }, include: { origin: true, destination: true } });
                    throw new Error(`Kursi habis untuk rute ${route?.origin.city} - ${route?.destination.city}`);
                }
            }
        }

        // 3. Create Registrant
        const bookingType = data.isWaitingList ? "WAITING_LIST" : (data.routeIds.length > 1 ? "PARTIAL_TRIP" : "FULL_TRIP");
        const status = data.isWaitingList ? "Waiting" : "Pending";

        const registrant = await tx.registrant.create({
            data: {
                nik: data.nik,
                nama: data.nama,
                phone: data.phone,
                email: data.email,
                asal: data.asal,
                tujuan: data.tujuan,
                eventId: data.eventId,
                status: status as any,
                bookingType: bookingType as any,
                jenisKelamin: data.jenisKelamin,
                tanggal_lahir: data.tanggal_lahir,
                tempat_lahir: data.tempat_lahir,
                alamat_saat_ini: data.alamat_saat_ini,
                ktpUrl: data.ktpUrl,
                kkUrl: data.kkUrl,
                hubungan: data.hubungan,
                parentId: data.parentId,
                bookingCode: data.bookingCode,
            }
        });

        // 4. Create BookingSegments
        for (let i = 0; i < data.routeIds.length; i++) {
            await tx.bookingSegment.create({
                data: {
                    registrantId: registrant.id,
                    routeId: data.routeIds[i],
                    sequence: i + 1
                }
            });
        }

        // 5. Create Waiting List Entry
        if (data.isWaitingList) {
            // Need Origin/Dest IDs. Fetch first and last route.
            const firstRoute = await tx.route.findUnique({ where: { id: data.routeIds[0] } });
            const lastRoute = await tx.route.findUnique({ where: { id: data.routeIds[data.routeIds.length - 1] } });

            if (firstRoute && lastRoute) {
                await tx.waitingList.create({
                    data: {
                        registrantId: registrant.id,
                        eventId: data.eventId,
                        originId: firstRoute.originId,
                        destinationId: lastRoute.destinationId,
                        requiredRouteIds: data.routeIds,
                        status: "WAITING"
                    }
                });
            }
        }

        return registrant;
    }
}
