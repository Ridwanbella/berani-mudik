const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testBusModel() {
    console.log("Testing Bus model fields...");

    try {
        // Test 1: Get a bus without any includes
        const bus = await prisma.bus.findFirst();
        console.log("\n=== Test 1: Bus without includes ===");
        console.log("Bus found:", bus ? "Yes" : "No");
        if (bus) {
            console.log("Bus ID:", bus.id);
            console.log("Bus name:", bus.name);
            console.log("ArmadaId:", bus.armadaId);
        }

        // Test 2: Try with lowercase armada
        console.log("\n=== Test 2: Bus with lowercase 'armada' ===");
        try {
            const busWithArmada = await prisma.bus.findFirst({
                include: {
                    armada: true
                }
            });
            console.log("SUCCESS with lowercase 'armada'");
            console.log("Has armada:", busWithArmada?.armada ? "Yes" : "No");
        } catch (err) {
            console.log("FAILED with lowercase 'armada'");
            console.log("Error:", err.message.split('\n')[0]);
        }

        // Test 3: Try with capitalized Armada
        console.log("\n=== Test 3: Bus with capitalized 'Armada' ===");
        try {
            const busWithArmada = await prisma.bus.findFirst({
                include: {
                    Armada: true
                }
            });
            console.log("SUCCESS with capitalized 'Armada'");
            console.log("Has Armada:", busWithArmada?.Armada ? "Yes" : "No");
        } catch (err) {
            console.log("FAILED with capitalized 'Armada'");
            console.log("Error:", err.message.split('\n')[0]);
        }

    } catch (error) {
        console.error("\nUnexpected error:", error.message);
    } finally {
        await prisma.$disconnect();
    }
}

testBusModel();
