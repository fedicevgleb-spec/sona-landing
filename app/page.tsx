import styles from "./page.module.css";
import Image from 'next/image';
// import { DownloadSona } from './src/features/downloadSona/DownloadSona';
import { SonaButton } from "./src/shared/sonaButton/SonaButton";
// import { FooterNavigation } from './src/entities/footerNavigation';
// import { Plates } from './src/pages/mainPage';
import { Lens } from './src/pages/mainPage/ui/Lens';
import { EarlyAccess } from './src/features/earlyAccess/EarlyAccess';
import { TempGallery } from './src/widgets/tempGallery/tempGallery';
import { SoftwareApplicationJsonLd } from "@/src/shared/seo/SoftwareApplicationJsonLd";
import Link from "next/link";
// import { MainVideo } from './src/pages/mainPage/ui/MainVideo';

export default function Home() {
  return (
    <div className={styles.page}>
      <SoftwareApplicationJsonLd />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          {/* Lens */}
          <Lens />
          {/* Content */}
          {/* <div className={styles.hero__content}>
            <p className={styles.hero__contentTitle}>
              Say what needs to get done.
            </p>
            <span className={styles.hero__contentSubtitle}>
              Ask questions, search and analyze files or the web, delegate multi-step tasks, and check project status – all by voice.
            </span>
          </div> */}
        </section>
        {/* Video Screen Section */}
        <section className={styles.videoScreeen}>
          <div className={styles.videoScreeen__container} id="href-demo">
            <h2 className={styles.videoScreeen__title}>
              Just talk: it looks at your screen when you ask and remembers your context and decisions.
            </h2>
            <Image src="/video_plug.avif" className={styles.videoScreeen__videoPlug} alt="video plug" width={1626} height={999} unoptimized />
          </div>
        </section>
        <TempGallery />
      </main>
      {/* footer section */}
      <footer className={styles.footer} id="waitlist">
        <div className={styles.footer__ctaBlock}>
          <h2 className={styles.pricingScreen__title}>
            Get early access
          </h2>
          <p className={styles.footer__subtitle}>
            Shape Sona with us: your feedback goes
            straight to the team.
          </p>
          <div className={styles.footer__accessStages}>
            <div className={styles.footer__accessStage}>
              <div className={styles.footer__leftSemiColumn} aria-hidden="true"></div>
              <div className={`${styles.footer__leftSemiColumn} ${styles.footer__leftSemiColumn_big}`} aria-hidden="true"></div>
              <div className={styles.footer__rightSemiColumn} aria-hidden="true"></div>
              <div className={`${styles.footer__rightSemiColumn} ${styles.footer__rightSemiColumn_big}`} aria-hidden="true"></div>
              <span>1</span>
              Join the waitlist
            </div>
            <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M0.300049 9.7C0.134363 9.7 4.88162e-05 9.83431 4.88162e-05 10C4.88162e-05 10.1657 0.134363 10.3 0.300049 10.3V10V9.7ZM0.300049 10V10.3H13.6V10V9.7H0.300049V10ZM16.3 10L13.3 8.26795V11.7321L16.3 10Z" fill="white" />
            </svg>
            <div className={styles.footer__accessStage}>
              <div className={styles.footer__leftSemiColumn} aria-hidden="true"></div>
              <div className={`${styles.footer__leftSemiColumn} ${styles.footer__leftSemiColumn_big}`} aria-hidden="true"></div>
              <div className={styles.footer__rightSemiColumn} aria-hidden="true"></div>
              <div className={`${styles.footer__rightSemiColumn} ${styles.footer__rightSemiColumn_big}`} aria-hidden="true"></div>
              <span>2</span>
              On <b>December 12,</b> we'll email you access
            </div>
            <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M0.300049 9.7C0.134363 9.7 4.88162e-05 9.83431 4.88162e-05 10C4.88162e-05 10.1657 0.134363 10.3 0.300049 10.3V10V9.7ZM0.300049 10V10.3H13.6V10V9.7H0.300049V10ZM16.3 10L13.3 8.26795V11.7321L16.3 10Z" fill="white" />
            </svg>
            <div className={styles.footer__accessStage}>
              <div className={styles.footer__leftSemiColumn} aria-hidden="true"></div>
              <div className={`${styles.footer__leftSemiColumn} ${styles.footer__leftSemiColumn_big}`} aria-hidden="true"></div>
              <div className={styles.footer__rightSemiColumn} aria-hidden="true"></div>
              <div className={`${styles.footer__rightSemiColumn} ${styles.footer__rightSemiColumn_big}`} aria-hidden="true"></div>
              <span>3</span>
              14 days of full access, free
            </div>
          </div>
          <div className={styles.footer__ctaCard}>
            <EarlyAccess />
            <div className={styles.footer__creditCardGroup}>
              <SonaButton appearance='transparent' renderAsSpan className={styles.footer__creditCard} style={{ height: 24 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.97266 13.9453C3.13086 13.9453 0 10.8145 0 6.97266C0 3.12402 3.13086 0 6.97266 0C10.8213 0 13.9453 3.12402 13.9453 6.97266C13.9453 10.8145 10.8213 13.9453 6.97266 13.9453ZM6.20703 10.3154C6.43945 10.3154 6.6377 10.2061 6.78125 9.98047L9.99414 4.92188C10.0762 4.77832 10.165 4.62109 10.165 4.4707C10.165 4.14941 9.88477 3.94434 9.58398 3.94434C9.40625 3.94434 9.22852 4.05371 9.09863 4.25879L6.17969 8.94824L4.79199 7.15723C4.62109 6.93164 4.4707 6.87012 4.27246 6.87012C3.96484 6.87012 3.72559 7.12305 3.72559 7.43066C3.72559 7.58789 3.78711 7.73828 3.88965 7.875L5.60547 9.98047C5.7832 10.2197 5.97461 10.3154 6.20703 10.3154Z" fill="#047EFF" />
                </svg>
                No credit card required
              </SonaButton>
              <span className={styles.footer__creditCardDescription}>
                We'll only use your email to send you access and product updates. See our <Link href="https://docs.google.com/document/d/1cF2TGXpt9lDOw6jKvGcB1YzG7Fayhcxm-CKSg08jOHU/edit?usp=sharing" target="_blank" style={{ textDecoration: 'underline' }}>Privacy Policy.</Link>
              </span>
            </div>
          </div>

        </div>

        <aside className={styles.footer__aside}>
          <div className={styles.footer__menu}>
            <span className={styles.footer__asideText}>Voice OS</span>
            {/* <FooterNavigation /> */}
            {/* <span className={styles.footer__copyright}>&copy; {new Date().getFullYear()} Sona Voice OS</span> */}
            <div className={styles.footer__navContainer}>
              <nav>
                <ul className={styles.footer__navList}>
                  <li>
                    <Link href="https://docs.google.com/document/d/1cF2TGXpt9lDOw6jKvGcB1YzG7Fayhcxm-CKSg08jOHU/edit?usp=sharing" target="_blank">
                      Privacy Policy
                    </Link>
                  </li>
                  {/* <li>
                    <Link href="/">
                      Terms of Use
                    </Link>
                  </li> */}
                  {/* <li>
                    <Link href="mailto:hello@sonavoice.com">
                      hello@sonavoiceos.com
                    </Link>
                  </li> */}
                </ul>
              </nav>
              <span className={styles.footer__copyrightTemp}>&copy; {new Date().getFullYear()} Sona Voice OS</span>
            </div>
          </div>
        </aside>
      </footer>
    </div >
  );
}
