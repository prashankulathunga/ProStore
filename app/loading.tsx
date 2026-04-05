import loader from '@/assets/loader.gif';
import Image from 'next/image';

const LoadingPage = () => {
    return (
        <div
            style={{
                display: 'flex',
                position: 'absolute',
                top: '0',
                right: '0',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                width:'100vw'
            }}
        >
            <Image src={loader} height={50} width={50} alt="loading..." />
        </div>
    );
};

export default LoadingPage;
