const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Load .env manually to ensure Prisma connects
const envPath = path.join(__dirname, '../.env');
if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    envConfig.split('\n').forEach(line => {
        const parts = line.split('=');
        if (parts.length >= 2) {
            const key = parts[0].trim();
            const value = parts.slice(1).join('=').trim().replace(/"/g, '');
            if (key && value && !process.env[key]) {
                process.env[key] = value;
            }
        }
    });
}

const prisma = new PrismaClient();

const firstNames = ["Budi", "Siti", "Agus", "Rina", "Dewi", "Andi", "Eko", "Tri", "Sri", "Hendra", "Yanto", "Lestari", "Putri", "Rizky", "Fajar", "Bayu", "Kartika", "Indra", "Mega", "Dimas"];
const lastNames = ["Santoso", "Wijaya", "Pratama", "Saputra", "Kusuma", "Hidayat", "Nugroho", "Wibowo", "Sari", "Indah", "Kurniawan", "Setiawan", "Puspa", "Utami", "Gunawan", "Rahayu"];
const destinations = ["Kota Palu", "Kabupaten Banggai", "Kabupaten Poso", "Kabupaten Sigi", "Kabupaten Donggala", "Kabupaten Morowali", "Kabupaten Buol", "Kabupaten Toli-Toli"];
const categories = ["Umum", "Mahasiswa", "Keluarga"];
const origins = ["Makassar", "Jakarta", "Surabaya", "Gorontalo", "Manado"];

async function main() {
    console.log("Starting seed...");
    const data = [];
    for (let i = 0; i < 500; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const dest = destinations[Math.floor(Math.random() * destinations.length)];
        const cat = categories[Math.floor(Math.random() * categories.length)];
        const origin = origins[Math.floor(Math.random() * origins.length)];

        // Status distribution
        const rand = Math.random();
        let status = 'Approved';
        if (rand > 0.6) status = 'Pending';
        if (rand > 0.9) status = 'Rejected';

        // Date distribution (2025-2026)
        // 70% chance for 2026, 30% for 2025
        const year = Math.random() > 0.3 ? 2026 : 2025;
        const month = Math.floor(Math.random() * 12);
        // Bias towards current months for 2026? No, strictly random is fine for chart demo
        const day = Math.floor(Math.random() * 28) + 1;
        const date = new Date(year, month, day);

        // Random NIK (16 digits) - ensure string
        const nikPart = Math.floor(10000000000000 + Math.random() * 90000000000000).toString().substring(0, 14);
        const nik = "72" + nikPart;

        // Random Phone
        const phone = "08" + Math.floor(1000000000 + Math.random() * 9000000000).toString();

        data.push({
            nama: `${firstName} ${lastName}`,
            nik: nik,
            phone: phone,
            tujuan: dest,
            kategori: cat,
            asal: origin,
            status: status,
            createdAt: date,
        });
    }

    // Use createMany for performance
    // Note: skipDuplicates might skip if NIK collision, which is fine
    const result = await prisma.registrant.createMany({
        data: data,
        skipDuplicates: true,
    });

    console.log(`Seeding complete! Inserted ${result.count} records.`);
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
