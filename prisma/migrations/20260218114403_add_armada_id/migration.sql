-- AlterTable
ALTER TABLE "Registrant" ADD COLUMN     "armadaId" INTEGER;

-- AlterTable
ALTER TABLE "Route" ADD COLUMN     "departurePoint" TEXT;

-- AddForeignKey
ALTER TABLE "Registrant" ADD CONSTRAINT "Registrant_armadaId_fkey" FOREIGN KEY ("armadaId") REFERENCES "Armada"("id") ON DELETE SET NULL ON UPDATE CASCADE;
