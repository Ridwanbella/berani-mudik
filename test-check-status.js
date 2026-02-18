const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testCheckStatus() {
    console.log("Testing check status query...");

    try {
        const registrant = await prisma.registrant.findFirst({
            where: {
                bookingCode: {
                    startsWith: "BM26"
                }
            },
            include: {
                event: true,
                bus: {
                    include: {
                        armada: true
                    }
                },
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

        console.log("Query successful!");
        console.log("Found registrant:", registrant ? "Yes" : "No");
        if (registrant) {
            console.log("Booking Code:", registrant.bookingCode);
            console.log("Name:", registrant.nama);
            console.log("Has bus:", registrant.bus ? "Yes" : "No");
            console.log("Has armada:", registrant.armada ? "Yes" : "No");
            console.log("Has segments:", registrant.segments?.length || 0);
        }
    } catch (error) {
        console.error("Query failed!");
        console.error("Full error:", error);
        console.error("\nError message:", error.message);
        console.error("Error code:", error.code);
        console.error("Error stack:", error.stack);
    } finally {
        await prisma.$disconnect();
    }
}

testCheckStatus();
