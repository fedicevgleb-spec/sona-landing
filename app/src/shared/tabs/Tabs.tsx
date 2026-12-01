// 'use client';
// import { useRef, useEffect } from 'react';
// import styles from './Tabs.module.css';

// interface ITabsProps {
//     items: {
//         label: string;
//         description?: string;
//         value: string;
//     }[];
//     value?: string;
//     defaultValue?: string;
//     onChange?: (value: string) => void;
// }

// export const Tabs: React.FC<ITabsProps> = ({ items, value, onChange }) => {
//     const listRef = useRef<HTMLDivElement>(null);
//     const activeItemRef = useRef<HTMLButtonElement>(null);
//     const highlightRef = useRef<HTMLSpanElement>(null);

//     useEffect(function EF_Highlight() {
//         const button = activeItemRef.current;
//         const highlight = highlightRef.current;
//         if (!button || !highlight) return;
//         highlight.style.maxWidth = `${button.offsetWidth}px`;
//         highlight.style.left = `${button.offsetLeft}px`;
//     }, [value, items]);

//     return (
//         <div className={`${styles.tabs__appearance} ${styles.tabs}`} role="tablist" ref={listRef}>
//             {items.map((item) => {
//                 const isActive = item.value === value;
//                 return (
//                     <button
//                         key={item.value}
//                         type="button"
//                         role="tab"
//                         aria-selected={isActive}
//                         className={`${styles.tabs__item} ${isActive ? styles.tabs__item_active : ''}`}
//                         ref={isActive ? activeItemRef : undefined}
//                         onClick={() => {
//                             onChange?.(item.value)
//                         }}
//                     >
//                         {item.label}
//                         {item.description && <span className={`${styles.tabs__appearance} ${styles.tabs__appearance_description} ${styles.tabs__description}`}>{item.description}</span>}
//                     </button>
//                 )
//             })}
//             <span className={styles.tabs__highlight} ref={highlightRef} aria-hidden="true" />
//         </div>
//     );
// };

'use client';
import { useRef, useEffect } from 'react';
import styles from './Tabs.module.css';

interface ITabsProps {
    items: {
        label: string;
        description?: string;
        value: string;
    }[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
}

export const Tabs: React.FC<ITabsProps> = ({ items, value, onChange }) => {
    const listRef = useRef<HTMLDivElement>(null);
    const activeItemRef = useRef<HTMLButtonElement>(null);
    const highlightRef = useRef<HTMLSpanElement>(null);
    const hasPositioned = useRef(false);

    useEffect(function EF_Highlight() {
        const list = listRef.current;
        const highlight = highlightRef.current;
        if (!list || !highlight) return;

        let frame = 0;

        const move = () => {
            const current = activeItemRef.current;
            if (!current) return;
            const width = current.getBoundingClientRect().width;
            if (width === 0) return;

            const animate = hasPositioned.current;
            if (!animate) highlight.style.transition = 'none';

            highlight.style.maxWidth = `${width}px`;
            highlight.style.left = `${current.offsetLeft}px`;

            if (!animate) {
                void highlight.offsetWidth;
                highlight.style.transition = '';
                hasPositioned.current = true;
            }
        };

        const observer = new ResizeObserver(() => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(move);
        });
        observer.observe(list);
        move();

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [value]);

    return (
        <div className={`${styles.tabs__appearance} ${styles.tabs}`} role="tablist" ref={listRef}>
            {items.map((item) => {
                const isActive = item.value === value;
                return (
                    <button
                        key={item.value}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${styles.tabs__item} ${isActive ? styles.tabs__item_active : ''}`}
                        ref={isActive ? activeItemRef : undefined}
                        onClick={() => {
                            onChange?.(item.value);
                        }}
                    >
                        {item.label}
                        {item.description && (
                            <span className={`${styles.tabs__appearance} ${styles.tabs__appearance_description} ${styles.tabs__description}`}>
                                {item.description}
                            </span>
                        )}
                    </button>
                );
            })}
            <span className={styles.tabs__highlight} ref={highlightRef} aria-hidden="true" />
        </div>
    );
};