
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testQuery() {
    console.log("Testing Prisma Query with lowercase 'armada' in Bus...");
    try {
        const registrant = await prisma.registrant.findFirst({
            include: {
                bus: {
                    include: {
                        armada: true // Try lowercase
                    }
                }
            },
            take: 1
        });
        console.log("Lowercase 'armada' query: SUCCESS");
    } catch (error) {
        console.log("Lowercase 'armada' query: FAILED. Error: " + error.message.split('\n')[0]);
        // console.log(error);
    }

    console.log("Testing Prisma Query with Capitalized 'Armada' in Bus...");
    try {
        const registrant = await prisma.registrant.findFirst({
            include: {
                bus: {
                    include: {
                        Armada: true // Try Capitalized
                    }
                }
            },
            take: 1
        });
        console.log("Capitalized 'Armada' query: SUCCESS");
    } catch (error) {
        console.log("Capitalized 'Armada' query: FAILED. Error: " + error.message.split('\n')[0]);
    }

    console.log("Testing Segment Route relations...");
    try {
        const registrant = await prisma.registrant.findFirst({
            include: {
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
            },
            take: 1
        });
        console.log("Segment Route query: SUCCESS");
    } catch (error) {
        console.log("Segment Route query: FAILED. Error: " + error.message.split('\n')[0]);
    }

    await prisma.$disconnect();
}

testQuery();
