const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testFinalQuery() {
    console.log("Testing FINAL check status query (without armada)...\n");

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
            console.log("\n=== Registrant Details ===");
            console.log("Name:", registrant.nama);
            console.log("Booking Code:", registrant.bookingCode);
            console.log("Status:", registrant.status);
            console.log("NIK:", registrant.nik);
            console.log("\n=== Bus Details ===");
            console.log("Has bus:", registrant.bus ? "Yes" : "No");
            if (registrant.bus) {
                console.log("Bus name:", registrant.bus.name);
                console.log("Bus nopol:", registrant.bus.nopol);
            }
            console.log("\n=== Route Details ===");
            console.log("Segments count:", registrant.segments?.length || 0);
            if (registrant.segments && registrant.segments.length > 0) {
                registrant.segments.forEach((seg, idx) => {
                    console.log(`Segment ${idx + 1}:`);
                    console.log(`  Origin: ${seg.route?.origin?.name || 'N/A'}`);
                    console.log(`  Destination: ${seg.route?.destination?.name || 'N/A'}`);
                });
            }
        } else {
            console.log("No registrant found with booking code starting with BM26");
        }

    } catch (error) {
        console.log("\n✗ Query failed!");
        console.log("Error:", error.message);
        console.log("\nFull error:");
        console.log(error);
    } finally {
        await prisma.$disconnect();
    }
}

testFinalQuery();
