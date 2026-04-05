'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export const ProductListImagePage = ({ image, slug }: { image: string; slug: string }) => {
    const router = useRouter();

    return (
        <div className="w-full flex-center cursor-pointer" onClick={() => router.push(`/product/${slug}`)}>
            {image ? (
                <Image
                    src={image}
                    alt="product-image"
                    width={150}
                    height={150}
                    className="rounded-md"
                />
            ) : (
                ''
            )}
        </div>
    );
};
