import ProductImages from '@/components/shared/product/productImages';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getProductBySlug } from '@/lib/actions/product.actions';
import { ShieldCheck, ShieldX, ShoppingCart } from 'lucide-react';
import { notFound } from 'next/navigation';

const ProductDetailsPage = async ({ params }: { params: { slug: string } }) => {
    const { slug } = await params;

    const product = await getProductBySlug(slug);
    if (!product) notFound();

    const newPrice = product.price.toString();
    const [part1, part2] = newPrice.split('.');

    return (
        <section>
            <div className="grid grid-cols-1 md:grid-cols-5">
                {/* Images column */}
                <div className=" col-span-2">
                    <ProductImages images={product.images} />
                </div>
                <div className="col-span-2 p-5">
                    {/* Details column */}
                    <div className="flex flex-col gap-6">
                        <p>
                            {product.brand} {product.category}
                        </p>
                        <h1 className="h3-bold">{product.name}</h1>
                        <p>
                            {product.rating} of {product.numReviews} Reviews
                        </p>
                        <div className="flex flex-col sm:flex-row sm:item-center gap-3 h2-bold">
                            <span>$</span>{product.price}
                        </div>
                        <div className="mt-2">
                            <p className="font-bold">Description</p>
                            <p>{product.description}</p>
                        </div>
                    </div>
                </div>
                <div className="col-span-1">
                    <Card className="border border-gray-200 shadow-xs rounded-[2.5rem] max-w-md w-full py-8">
                        <CardContent>
                            <div className="flex flex-col gap-1">
                                <div className="flex-between">
                                    <p className="font-medium">Price</p>
                                    <div>
                                        <p className="flex gap-1">
                                            <span className="text-base font-medium">$</span>
                                            <span className="h2-bold font-bold">{`${part1}`}</span>
                                            <span className="text-base font-medium">{`.${part2}`}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex-between mt-2">
                                    <p className="font-medium">Status</p>
                                    <p>
                                        {product.stock > 0 ? (
                                            <Badge variant="secondary">
                                                {' '}
                                                <ShieldCheck /> In Stoke
                                            </Badge>
                                        ) : (
                                            <Badge variant="destructive">
                                                {' '}
                                                <ShieldX /> Out Of Stoke
                                            </Badge>
                                        )}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button size="sm" variant="default" className="w-full">
                                <ShoppingCart />
                                AddToCart
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default ProductDetailsPage;
