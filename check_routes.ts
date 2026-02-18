
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('--- Checking Routes (Raw) ---');
    try {
        const routes = await prisma.$queryRaw`SELECT * FROM "Route"`;
        console.dir(routes, { depth: null });

        console.log('\n--- Checking Buses (Raw) ---');
        const buses = await prisma.$queryRaw`SELECT * FROM "Bus"`;
        console.dir(buses, { depth: null });

        console.log('\n--- Checking Registrants (Raw) ---');
        const registrants = await prisma.registrant.findMany({
            take: 5,
            orderBy: { updatedAt: 'desc' },
            select: { id: true, nama: true, asal: true, tujuan: true, busId: true }
        });
        console.table(registrants);

    } catch (error) {
        console.error("Raw query error:", error);
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
