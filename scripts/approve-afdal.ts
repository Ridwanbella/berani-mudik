
import { PrismaClient, Registrant } from '../src/lib/generated-prisma';

const prisma = new PrismaClient();

async function main() {
    const user = await prisma.registrant.findFirst({
        where: {
            nama: {
                contains: 'Afdal Velix',
                // mode: 'insensitive' // No insensitive in sqlite, but standard prisma sometimes supports it depending on setup. But just 'contains' is safer or exact match.
            },
        },
    });

    if (!user) {
        console.log('User Afdal Velix not found.');
        // Let's try to list all users to see the name
        const allUsers = await prisma.registrant.findMany();
        console.log('Available users:', allUsers.map((u: Registrant) => u.nama));
        return;
    }

    console.log(`Found user: ${user.nama} with Booking Code: ${user.bookingCode}`);

    const updatedUser = await prisma.registrant.update({
        where: {
            id: user.id,
        },
        data: {
            status: 'Approved',
        },
    });

    console.log(`Updated status for ${updatedUser.nama} to APPROVED.`);
    console.log(`Booking Code: ${updatedUser.bookingCode}`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
