import { Metadata } from 'next';
import ProductListPage from '@/components/shared/product/product-list';
import { getLatestProducts } from '@/lib/actions/product.actions';
import type { Product } from '@/types';

export const metadata: Metadata = {
    title: 'Home',
};

const HomePage = async () => {
    // because we get a createAt as a string
    const listOfProducts = await getLatestProducts();
    const normalizedProduct: Product[] = listOfProducts.map((p) => ({
        ...p,
        createdAt: new Date(p.CreatedAt),
    }));

    console.log('List of Product: ', listOfProducts);

    return (
        <div>
            <ProductListPage data={normalizedProduct} title="Newest Arrivals" />
        </div>
    );
};

export default HomePage;
