'use client';
import { useState } from 'react';
import styles from './tempGallery.module.css';
import { Tabs } from '@/src/shared/tabs/Tabs';
import Image from 'next/image';
import { PLATES_DATA } from '@/src/pages/mainPage/model/PLATES_DATA';
import { SonaButton } from '@/src/shared/sonaButton/SonaButton';

const TEMP_GALLERY_DATA = {
    founders: [
        {
            title: 'Check your work against your decisions',
            description: 'Sona looks at your screen when you ask and remembers what you agreed on',
            cover: '/temp/f1.avif',
            icon: ['/services/safari.png'],
        },
        {
            title: 'Reply to investors in seconds',
            description: 'Sona writes the email for you, right where you work, with your project context in mind',
            cover: '/temp/f2.avif',
            icon: ['/services/gmail.png'],
        },
        {
            title: 'Get it out of your head',
            description: 'Say it from anywhere on your Mac. Sona finds what you need and turns it into tasks and reminders',
            cover: '/temp/f3.avif',
            icon: ['/services/slack.png', '/services/reminders.png'],
        },
    ],
    managers: [
        {
            title: 'Catch mismatches before they ship',
            description: `Sona checks what's on your screen, in any app, against your team's and clients' decisions`,
            cover: '/temp/m1.avif',
            icon: ['/services/notion.png'],
        },
        {
            title: 'Know where things stand, instantly',
            description: 'No more digging through threads. Just ask',
            cover: '/temp/m2.avif',
            icon: ['/services/slack.png'],
        },
        {
            title: 'From meeting to action in one sentence',
            description: 'Say what needs to happen. Sona sets it up and waits for your OK',
            cover: '/temp/m3.avif',
            icon: ['/services/notion.png', '/services/reminders.png'],
        },
    ],
    creators: [
        {
            title: 'Circle it. Say what you need',
            description: 'Highlight anything on your screen and tell Sona what to do with it: edits, questions, notes, or a ready doc',
            cover: '/temp/c1.avif',
            icon: ['/services/sona.png'],
        },
        {
            title: 'From inspiration to ideas in seconds',
            description: 'Sona remembers your style and where you keep your plans',
            cover: '/temp/c2.avif',
            icon: ['/services/chrome.png'],
        },
        {
            title: 'Stop digging through files',
            description: 'Ask from anywhere on your Mac. Sona finds what you need and sorts it for you',
            cover: '/temp/c3.avif',
            icon: ['/services/finder.png'],
        },
    ],
}

export const TempGallery = () => {
    const [activeItem, setActiveItem] = useState<'founders' | 'managers' | 'creators'>('founders');
    const handleChange = (value: string) => {
        setActiveItem(value as 'founders' | 'managers' | 'creators');
    };
    return (
        <section className={styles.section}>
            <h2 className={styles.section__title}>
                Built for people who juggle a lot
            </h2>
            <div className={styles.section__tabsContainer}>
                <div>
                <Tabs
                    items={[
                        { label: 'Founders', value: 'founders' },
                        { label: 'Managers', value: 'managers' },
                        { label: 'Creators', value: 'creators' },
                    ]}
                    value={activeItem}
                    onChange={(value) => {
                        handleChange(value);
                    }}
                    defaultValue="founders"
                    
                />
                </div>
            </div>
            <div className={styles.section__lists}>
            {(Object.keys(TEMP_GALLERY_DATA) as (keyof typeof TEMP_GALLERY_DATA)[]).map((audience) => (
                 <ul
                 key={audience}
                 className={
                     audience === activeItem
                         ? styles.section__list
                         : `${styles.section__list} ${styles.section__list_inactive}`
                 }
                 aria-hidden={audience !== activeItem}
                 inert={audience !== activeItem}
             >
                    {TEMP_GALLERY_DATA[audience].map((item) => (
                        <li className={styles.contextCardTemp} key={item.title}>
                            <Image src={item.cover} alt="" width={362} height={285} unoptimized />
                            <div className={styles.contextCard__textBlockTemp}>
                                <h3 className={styles.contextCard__titleTemp}>{item.title}</h3>
                                <p className={styles.contextCard__textTemp}>{item.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            ))}
            </div>

            <div className={styles.platesTemp} style={{ '--plates-count': PLATES_DATA.length } as React.CSSProperties}>
                {PLATES_DATA.map((plate, index) => (
                    <div
                        className={styles.platesTemp__mediaPlate}
                        style={{
                            '--element-index-temp': index + 1,
                            zIndex: Math.round(12 - Math.abs(index - (PLATES_DATA.length - 1) / 2)),
                        } as React.CSSProperties}
                        key={index}
                    >
                        <Image src={plate.icon} alt={plate.label} unoptimized width={75} height={75} />
                        {/* {plate.label} */}
                    </div>
                ))}
            </div>
            <span className={styles.section__someText}>Works anywhere on your Mac</span>
            <SonaButton
                className={styles.casesBlockTemp__content}
                renderAsSpan
            >
                <SonaButton style={{ width: 'auto', padding: '2px 8px' }}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.81445 4.86719H2.44043C1.09375 4.86719 0 3.80762 0 2.4541C0 1.10059 1.09375 0 2.44043 0C3.78711 0 4.88086 1.10059 4.88086 2.4541V3.82129H8.03223V2.4541C8.03223 1.10059 9.12598 0 10.4727 0C11.8193 0 12.9131 1.10059 12.9131 2.4541C12.9131 3.80762 11.8193 4.86719 10.4727 4.86719H9.09863V8.05957H10.4727C11.8193 8.05957 12.9131 9.11914 12.9131 10.4727C12.9131 11.8262 11.8193 12.9199 10.4727 12.9199C9.12598 12.9199 8.03223 11.8262 8.03223 10.4727V9.10547H4.88086V10.4727C4.88086 11.8262 3.78711 12.9199 2.44043 12.9199C1.09375 12.9199 0 11.8262 0 10.4727C0 9.11914 1.09375 8.05957 2.44043 8.05957H3.81445V4.86719ZM2.44043 3.83496H3.81445V2.4541C3.81445 1.69531 3.19238 1.06641 2.44043 1.06641C1.68848 1.06641 1.06641 1.69531 1.06641 2.4541C1.06641 3.21289 1.68848 3.83496 2.44043 3.83496ZM10.4727 3.83496C11.2246 3.83496 11.8467 3.21289 11.8467 2.4541C11.8467 1.69531 11.2246 1.06641 10.4727 1.06641C9.7207 1.06641 9.09863 1.69531 9.09863 2.4541V3.83496H10.4727ZM4.88086 8.05957H8.03223V4.86719H4.88086V8.05957ZM2.44043 9.08496C1.68848 9.08496 1.06641 9.70703 1.06641 10.4658C1.06641 11.2246 1.68848 11.8467 2.44043 11.8467C3.19238 11.8467 3.81445 11.2246 3.81445 10.4658V9.08496H2.44043ZM10.4727 9.08496H9.09863V10.4658C9.09863 11.2246 9.7207 11.8467 10.4727 11.8467C11.2246 11.8467 11.8467 11.2246 11.8467 10.4658C11.8467 9.70703 11.2246 9.08496 10.4727 9.08496Z" fill="black" fillOpacity="0.5" />
                    </svg>
                    Command
                </SonaButton>
                <div className={styles.casesBlockTemp__textWrapper}>
                    <span className={styles.casesBlockTemp__contentText}>Just need text? Hold a key and dictate</span>
                    <span className={styles.casesBlockTemp__contentDesc}>Sona's smart dictation learns your voice, your words, and your terms.</span>
                </div>
            </SonaButton>


        </section>
    );
};