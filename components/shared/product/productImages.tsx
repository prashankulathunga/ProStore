'use client';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useState } from 'react';

const ProductImages = ({ images }: { images: string[] }) => {
    const [current, setCurrent] = useState(0);

    console.log(images);
    return (
        <div className="space-y-4">
            <Image
                src={images[current]}
                alt="product-image"
                width={1000}
                height={1000}
                className="object-cover object-center min-h-md"
            />
            <div className="flex">
                {images.map((image, index) => (
                    <div key={index} className={cn('border border-gray-200 mr-2 cursor-pointer rounded-xl hover:border-yellow-100', current == index && 'border-yellow-400')}>
                        <Image
                            src={image}
                            alt={`image-${index}`}
                            width={100}
                            height={100}
                            onClick={() => {
                                setCurrent(index);
                            }}
                            className='rounded-xl'
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductImages;
