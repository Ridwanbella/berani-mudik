const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testArmadaField() {
    console.log("Testing Armada field in Bus model...\n");

    try {
        // Test 1: Check if we can query bus with Armada (capitalized)
        console.log("=== Test 1: Using capitalized 'Armada' ===");
        const busWithArmada = await prisma.bus.findFirst({
            where: {
                armadaId: { not: null }
            },
            include: {
                Armada: true
            }
        });

        if (busWithArmada) {
            console.log("✓ SUCCESS with 'Armada'");
            console.log("Bus:", busWithArmada.name);
            console.log("Armada:", busWithArmada.Armada?.name || "null");
        } else {
            console.log("No bus with armada found");
        }

    } catch (error) {
        console.log("✗ FAILED with 'Armada'");
        console.log("Error:", error.message.substring(0, 200));
    }

    console.log("\n");

    try {
        // Test 2: Check if we can query bus with armada (lowercase)
        console.log("=== Test 2: Using lowercase 'armada' ===");
        const busWithArmada = await prisma.bus.findFirst({
            where: {
                armadaId: { not: null }
            },
            include: {
                armada: true
            }
        });

        if (busWithArmada) {
            console.log("✓ SUCCESS with 'armada'");
            console.log("Bus:", busWithArmada.name);
            console.log("Armada:", busWithArmada.armada?.name || "null");
        } else {
            console.log("No bus with armada found");
        }

    } catch (error) {
        console.log("✗ FAILED with 'armada'");
        console.log("Error:", error.message.substring(0, 200));
    }

    await prisma.$disconnect();
}

testArmadaField();
