import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/types';
import Image from 'next/image';

const ProductCard = ({ product }: { product: Product }) => {
    const newPrice = product.price.toString();
    const [part1, part2] = newPrice.split('.');

    return (
        <div className="m-1">
            <Card
                className={`${product.isFeatured ? '' : 'bg-destructive/1 mx-2'}w-full border border-slate-200 min-h-full`}
            >
                <div className="w-full flex-center">
                    {product.images ? (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            width={150}
                            height={150}
                            className="rounded-md"
                        />
                    ) : (
                        ''
                    )}
                </div>
                <CardHeader>
                    <CardTitle className="py-1 text-gray-400 text-xs">{`${product.brand}`}</CardTitle>
                    <CardTitle className="py-1 text-sm max-w-3/4">{`${product.name}`}</CardTitle>
                    <CardDescription className='text-sm'>{product.category}</CardDescription>
                </CardHeader>
                <CardFooter>
                    <div className="flex-between w-full">
                        <p className="text-md text-yellow-800">{`${product.rating} Stars`}</p>

                        {product.isFeatured ? (
                            <p className="flex gap-1">
                                <span className="text-xs font-medium">$</span>
                                <span className="text-xl font-bold">{`${part1}`}</span>
                                <span className="text-xs font-medium">{`.${part2}`}</span>
                            </p>
                        ) : (
                            <p className="text-xs md:text-sm text-destructive font-medium">
                                Out Of Stock
                            </p>
                        )}
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
};

export default ProductCard;
