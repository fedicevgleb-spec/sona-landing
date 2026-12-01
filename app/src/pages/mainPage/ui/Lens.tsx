'use client';
import { WaitlistButton } from '../../../features/downloadSona/DownloadSona';
// import { SonaButton } from '../../../shared/sonaButton/SonaButton';
import styles from './Lens.module.css';
import dynamic from 'next/dynamic';
// import Link from 'next/link';
const Glass = dynamic(() => import('@samasante/liquid-glass').then(mod => mod.Glass), { ssr: false });

export const Lens = () => {
    return (
        <div className={styles.container}>
            {/* <Glass
                radius={999}
                refract={
                    <img
                        // src="/hero_bg_with_clouds.png"
                        src="/og_2.avif"
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "cover", transform: "translateY(-350px)" }}
                    />
                }
                behind="#74B6E2"
                optics={{
                    strength: 0.35,
                    depth: 0.2,
                    curvature: 0.99,
                    dispersion: 0.1,
                    bend: 0.2,
                    frost: 1,
                }}
                style={{ width: '100%', height: '100%' }}
            /> */}
            <div className={styles.hero__lens}>
                <div className={styles.hero__lensContent}>
                    <p className={styles.hero__description}>
                        Sona VoiceOS for Mac
                    </p>
                    <h1 className={styles.hero__title}>
                        An AI layer on top
                        <br />of your screen</h1>
                    <p className={styles.hero__subtitle}>
                        Ask Sona without leaving your work, anywhere on your Mac
                    </p>
                </div>
                <WaitlistButton appearance="blue" className={styles.hero__ctaButton} href="#waitlist" />
            </div>
        </div>
    );
};