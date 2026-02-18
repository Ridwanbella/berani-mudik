const { PrismaClient } = require('./src/lib/generated-prisma');
const prisma = new PrismaClient();

async function main() {
    console.log('Testing Registrant schema...');
    try {
        const reg = await prisma.registrant.findFirst();
        console.log('Registrant Query Result: FOUND');
        if (reg && 'armadaId' in reg) {
            console.error('FAIL: armadaId still present in result!');
            process.exit(1);
        } else {
            console.log('PASS: armadaId field not present.');
        }
    } catch (e) {
        console.error('Registrant Error:', e.message);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main();
