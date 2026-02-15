import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const events = await prisma.event.count();
    const destinations = await prisma.destination.count();
    const buses = await prisma.bus.count();
    const registrants = await prisma.registrant.count();

    console.log({
        events,
        destinations,
        buses,
        registrants
    });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
