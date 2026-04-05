'use server';
import { prisma } from '@/db/prisma';

// get latest product
export async function getLatestProducts() {
    const data = await prisma.product.findMany({
        take: 4,
        orderBy: { CreatedAt: 'desc' },
    });
    return data;
}

// get single product by it's slug
export const getProductBySlug = async (slug: string) => {
    return await prisma.product.findFirst({
        where: { slug: slug },
    });
};

