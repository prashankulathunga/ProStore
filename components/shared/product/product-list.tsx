import ProductCard from '@/components/shared/product/product-card';
import type { Product } from '@/types';

const ProductListPage = ({ data, title }: { data: Product[]; title?: string }) => {
    return (
        <div className="wrapper">
            <h2 className="h2-bold mb-8">{title ? title : ''}</h2>
            {data.length > 0 ? (
                <div className="grid grid-cols-1.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {data.map((products: Product, index: number) => (
                        <ProductCard key={index} product={products} />
                    ))}
                </div>
            ) : (
                <div>
                    <p className="h3-bold">No Product Found</p>
                </div>
            )}
        </div>
    );
};

export default ProductListPage;
