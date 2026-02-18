-- DropForeignKey
ALTER TABLE "Bus" DROP CONSTRAINT "Bus_destinationId_fkey";

-- AlterTable
ALTER TABLE "Bus" ALTER COLUMN "destinationId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Bus" ADD CONSTRAINT "Bus_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination"("id") ON DELETE SET NULL ON UPDATE CASCADE;
