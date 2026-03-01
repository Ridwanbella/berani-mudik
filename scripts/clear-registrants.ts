import { PrismaClient } from '../src/lib/generated-prisma';

const prisma = new PrismaClient();

async function main() {
    console.log('--- Clearing All Registrant Data (and dependencies) ---');
    try {
        await prisma.bookingSegment.deleteMany({});
        console.log('Cleared BookingSegments.');
        await prisma.waitingList.deleteMany({});
        console.log('Cleared WaitingList.');
        const deleted = await prisma.registrant.deleteMany({});
        console.log(`Successfully deleted ${deleted.count} registrants.`);
    } catch (error) {
        console.error('Error clearing registrants:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
