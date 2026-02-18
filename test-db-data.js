const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkData() {
    console.log("Checking database data...\n");

    try {
        // Check total registrants
        const total = await prisma.registrant.count();
        console.log("Total registrants:", total);

        // Get first few registrants
        const registrants = await prisma.registrant.findMany({
            take: 5,
            select: {
                id: true,
                nama: true,
                bookingCode: true,
                status: true
            }
        });

        console.log("\nFirst 5 registrants:");
        registrants.forEach((r, idx) => {
            console.log(`${idx + 1}. ${r.nama} - ${r.bookingCode || 'No booking code'} - ${r.status}`);
        });

        // Try simple query without any includes
        console.log("\n=== Testing simple query ===");
        const simple = await prisma.registrant.findFirst();
        console.log("Simple query successful:", simple ? "Yes" : "No");

        // Try with event include only
        console.log("\n=== Testing with event include ===");
        const withEvent = await prisma.registrant.findFirst({
            include: {
                event: true
            }
        });
        console.log("Event include successful:", withEvent ? "Yes" : "No");

        // Try with bus include only
        console.log("\n=== Testing with bus include ===");
        const withBus = await prisma.registrant.findFirst({
            include: {
                bus: true
            }
        });
        console.log("Bus include successful:", withBus ? "Yes" : "No");

    } catch (error) {
        console.log("\n✗ Error!");
        console.log("Message:", error.message);
    } finally {
        await prisma.$disconnect();
    }
}

checkData();
