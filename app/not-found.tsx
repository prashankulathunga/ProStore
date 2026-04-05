'use client';
import Image from 'next/image';
import { APP_NAME } from '@/lib/constant';
import logo from '@/public/images/logo.svg';
import { Button } from '@/components/ui/button';

const NotFoundPage = () => {
    return (
        <div className="flex-center flex-col min-h-screen">
            <Image src={logo} alt={`${APP_NAME} logo`} priority={true} width={48} height={48} />
            <div className="p-6 w-1/3 rounded-lg shadow-sm text-center">
                <h1 className="h1-bold mb-4">Not Found</h1>
                <p className="text-destructive">Could not find requested page</p>
                <Button variant="outline" onClick={() => (window.location.href = '/')}>
                    Back To Home
                </Button>
            </div>
        </div>
    );
};

export default NotFoundPage;
