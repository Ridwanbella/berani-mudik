const { PrismaClient } = require('../src/lib/generated-prisma');
const p = new PrismaClient();

async function main() {
    console.log('=== FULL DB STATE ===');

    const buses = await p.bus.findMany({ select: { id: true, nopol: true, name: true, transportGroupId: true, destinationId: true } });
    console.log('\nBUSES:', JSON.stringify(buses, null, 2));

    const groups = await p.transportGroup.findMany({ select: { id: true, name: true, type: true } });
    console.log('\nGROUPS:', JSON.stringify(groups, null, 2));

    const dests = await p.destination.findMany({ select: { id: true, name: true, region: true } });
    console.log('\nDESTINATIONS:', JSON.stringify(dests, null, 2));

    const armadas = await p.armada.findMany({ select: { id: true, name: true } });
    console.log('\nARMADAS:', JSON.stringify(armadas, null, 2));

    console.log('\n=== CLEANING BUSES ===');
    const del = await p.bus.deleteMany({});
    console.log('Deleted buses:', del.count);
}

main().catch(console.error).finally(() => p.$disconnect());
