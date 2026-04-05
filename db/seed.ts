import 'dotenv/config';
import sampleData from '../db/sample-data';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = `${process.env.DATABASE_URL}`;

if (!connectionString) {
    throw new Error('DATABASE_URL not defined');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    // Only be Test
    console.log(`Prisma connected, DB: ${connectionString}`);
    await prisma.product.deleteMany({});

    await prisma.product.createMany({ data: sampleData.products });
    console.log('Database seeds successfully');
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });
