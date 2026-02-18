const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testFixedQuery() {
    console.log("Testing FIXED check status query...\n");

    try {
        const registrant = await prisma.registrant.findFirst({
            where: {
                bookingCode: {
                    startsWith: "BM26"
                }
            },
            include: {
                event: true,
                bus: true,
                armada: true,
                segments: {
                    include: {
                        route: {
                            include: {
                                origin: true,
                                destination: true
                            }
                        }
                    }
                }
            }
        });

        console.log("✓ Query successful!");
        if (registrant) {
            console.log("\nRegistrant found:");
            console.log("- Name:", registrant.nama);
            console.log("- Booking Code:", registrant.bookingCode);
            console.log("- Status:", registrant.status);
            console.log("- Has bus:", registrant.bus ? "Yes" : "No");
            console.log("- Has armada:", registrant.armada ? "Yes" : "No");
            console.log("- Armada name:", registrant.armada?.name || "N/A");
            console.log("- Bus name:", registrant.bus?.name || "N/A");
            console.log("- Segments count:", registrant.segments?.length || 0);
        } else {
            console.log("No registrant found with booking code starting with BM26");
        }

    } catch (error) {
        console.log("✗ Query failed!");
        console.log("Error:", error.message);
    } finally {
        await prisma.$disconnect();
    }
}

testFixedQuery();
