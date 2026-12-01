'use client';
import styles from './Header.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { WaitlistButton } from '@/src/features/downloadSona/DownloadSona';
import dynamic from 'next/dynamic';
const Glass = dynamic(() => import('@samasante/liquid-glass').then(mod => mod.Glass), { ssr: false });


export const Header = () => {
    const pathname = usePathname();
    if (pathname === '/privacy') {
        return null;
    }

    return (
        <header className={styles.header}>
            <Glass
                height={50}
                radius={50}
                refract={
                    <img
                        src="/refractions/refraction_0.png"
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                }
                behind="#74B6E2"
                optics={{
                    strength: 0.2,
                    depth: 0.05,
                    curvature: 0.5,
                    dispersion: 0.7,
                    bend: 1,
                    frost: 0.1,
                }}
                style={{ width: '100%', height: '100%' }}
            />
            <div className={styles.header__content}>
                {/* Logo block */}
                <Link href="/" className={styles.header__logoBlock}>
                    <Image src="/sona_main_logo.png" alt="" width={40} height={40} unoptimized />
                    <div className={styles.header__logoText}>
                        <p className="">Sona</p>
                        <span>Voice OS</span>
                    </div>
                </Link>
                {/* Action */}
                <WaitlistButton appearance='blue' className={styles.header__actionButton} iconSize='small' href="/#waitlist" />
            </div>
        </header>
    );
};
