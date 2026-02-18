-- CreateEnum
CREATE TYPE "BookingType" AS ENUM ('FULL_TRIP', 'PARTIAL_TRIP', 'WAITING_LIST');

-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('Pending', 'Approved', 'Rejected', 'Reserved', 'Cancelled', 'Waiting');

-- CreateTable
CREATE TABLE "Event" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "cancellationDeadline" TIMESTAMP(3),
    "departureDate" TIMESTAMP(3),

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Destination" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "city" TEXT,
    "region" TEXT,
    "code" TEXT,
    "quota" INTEGER NOT NULL,
    "isOpen" BOOLEAN NOT NULL DEFAULT true,
    "eventId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Destination_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bus" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "nopol" TEXT NOT NULL,
    "seats" INTEGER NOT NULL,
    "destinationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "armadaId" INTEGER,
    "transportGroupId" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'Aktif',

    CONSTRAINT "Bus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Armada" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT,
    "phone" TEXT,
    "terminal" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "destinationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Armada_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransportGroup" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TransportGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Route" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL DEFAULT 1,
    "originId" INTEGER NOT NULL,
    "destinationId" INTEGER NOT NULL,
    "transportGroupId" INTEGER NOT NULL DEFAULT 1,
    "capacityTotal" INTEGER NOT NULL DEFAULT 0,
    "capacityUsed" INTEGER NOT NULL DEFAULT 0,
    "quota" INTEGER NOT NULL DEFAULT 0,
    "busId" INTEGER,
    "price" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "duration" INTEGER,
    "departureDate" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Route_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AppConfig" (
    "id" SERIAL NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "AppConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Registrant" (
    "id" TEXT NOT NULL,
    "nik" TEXT NOT NULL,
    "eventId" INTEGER NOT NULL DEFAULT 1,
    "nama" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "asal" TEXT,
    "tujuan" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "bookingType" "BookingType" NOT NULL DEFAULT 'FULL_TRIP',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ktpUrl" TEXT,
    "busId" INTEGER,
    "bookingCode" TEXT,
    "alamat_saat_ini" TEXT,
    "hubungan" TEXT DEFAULT 'Kepala Keluarga',
    "parentId" TEXT,
    "tanggal_lahir" TIMESTAMP(3),
    "tempat_lahir" TEXT,
    "seatNumber" TEXT,
    "ticketCode" TEXT,
    "jenisKelamin" TEXT,
    "rejectionReason" TEXT,

    CONSTRAINT "Registrant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookingSegment" (
    "id" TEXT NOT NULL,
    "registrantId" TEXT NOT NULL,
    "routeId" INTEGER NOT NULL,
    "sequence" INTEGER NOT NULL,

    CONSTRAINT "BookingSegment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaitingList" (
    "id" TEXT NOT NULL,
    "registrantId" TEXT NOT NULL,
    "originId" INTEGER NOT NULL,
    "destinationId" INTEGER NOT NULL,
    "eventId" INTEGER NOT NULL,
    "requiredRouteIds" INTEGER[],
    "status" TEXT NOT NULL DEFAULT 'WAITING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WaitingList_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TripLine" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "eventId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TripLine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TripLineStop" (
    "id" SERIAL NOT NULL,
    "tripLineId" INTEGER NOT NULL,
    "destinationId" INTEGER NOT NULL,
    "stopOrder" INTEGER NOT NULL,

    CONSTRAINT "TripLineStop_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RouteTripLine" (
    "id" SERIAL NOT NULL,
    "routeId" INTEGER NOT NULL,
    "tripLineId" INTEGER NOT NULL,

    CONSTRAINT "RouteTripLine_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Destination_code_key" ON "Destination"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Bus_nopol_key" ON "Bus"("nopol");

-- CreateIndex
CREATE INDEX "Route_eventId_originId_idx" ON "Route"("eventId", "originId");

-- CreateIndex
CREATE INDEX "Route_eventId_destinationId_idx" ON "Route"("eventId", "destinationId");

-- CreateIndex
CREATE UNIQUE INDEX "Route_eventId_originId_destinationId_transportGroupId_busId_key" ON "Route"("eventId", "originId", "destinationId", "transportGroupId", "busId");

-- CreateIndex
CREATE UNIQUE INDEX "AppConfig_key_key" ON "AppConfig"("key");

-- CreateIndex
CREATE UNIQUE INDEX "Registrant_nik_eventId_key" ON "Registrant"("nik", "eventId");

-- CreateIndex
CREATE INDEX "BookingSegment_routeId_idx" ON "BookingSegment"("routeId");

-- CreateIndex
CREATE UNIQUE INDEX "BookingSegment_registrantId_routeId_key" ON "BookingSegment"("registrantId", "routeId");

-- CreateIndex
CREATE UNIQUE INDEX "WaitingList_registrantId_key" ON "WaitingList"("registrantId");

-- CreateIndex
CREATE INDEX "WaitingList_eventId_originId_destinationId_idx" ON "WaitingList"("eventId", "originId", "destinationId");

-- CreateIndex
CREATE UNIQUE INDEX "TripLineStop_tripLineId_stopOrder_key" ON "TripLineStop"("tripLineId", "stopOrder");

-- CreateIndex
CREATE UNIQUE INDEX "TripLineStop_tripLineId_destinationId_key" ON "TripLineStop"("tripLineId", "destinationId");

-- CreateIndex
CREATE UNIQUE INDEX "RouteTripLine_routeId_tripLineId_key" ON "RouteTripLine"("routeId", "tripLineId");

-- AddForeignKey
ALTER TABLE "Destination" ADD CONSTRAINT "Destination_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_armadaId_fkey" FOREIGN KEY ("armadaId") REFERENCES "Armada"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_transportGroupId_fkey" FOREIGN KEY ("transportGroupId") REFERENCES "TransportGroup"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Armada" ADD CONSTRAINT "Armada_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Route" ADD CONSTRAINT "Route_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Route" ADD CONSTRAINT "Route_transportGroupId_fkey" FOREIGN KEY ("transportGroupId") REFERENCES "TransportGroup"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Route" ADD CONSTRAINT "Route_busId_fkey" FOREIGN KEY ("busId") REFERENCES "Bus"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Route" ADD CONSTRAINT "Route_originId_fkey" FOREIGN KEY ("originId") REFERENCES "Destination"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Route" ADD CONSTRAINT "Route_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registrant" ADD CONSTRAINT "Registrant_busId_fkey" FOREIGN KEY ("busId") REFERENCES "Bus"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registrant" ADD CONSTRAINT "Registrant_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingSegment" ADD CONSTRAINT "BookingSegment_registrantId_fkey" FOREIGN KEY ("registrantId") REFERENCES "Registrant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingSegment" ADD CONSTRAINT "BookingSegment_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "Route"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaitingList" ADD CONSTRAINT "WaitingList_registrantId_fkey" FOREIGN KEY ("registrantId") REFERENCES "Registrant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripLine" ADD CONSTRAINT "TripLine_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripLineStop" ADD CONSTRAINT "TripLineStop_tripLineId_fkey" FOREIGN KEY ("tripLineId") REFERENCES "TripLine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripLineStop" ADD CONSTRAINT "TripLineStop_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RouteTripLine" ADD CONSTRAINT "RouteTripLine_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "Route"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RouteTripLine" ADD CONSTRAINT "RouteTripLine_tripLineId_fkey" FOREIGN KEY ("tripLineId") REFERENCES "TripLine"("id") ON DELETE CASCADE ON UPDATE CASCADE;
