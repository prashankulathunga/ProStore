import React from 'react';
import { APP_NAME } from '@/lib/constant';

const FooterPage = () => {
    const currDate = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-100">
            <div className="wrapper flex-center p-5 text-sm font-medium text-secondary-foreground">
                {currDate} {APP_NAME}. All Right Reserved
            </div>
        </footer>
    );
};

export default FooterPage;
