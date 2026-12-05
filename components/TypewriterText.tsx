import type { CSSProperties } from 'react';
import styles from './TypewriterText.module.css';

/** Server-rendered text: one accessible phrase and a decorative, CSS-only typing effect. */
export default function TypewriterText({ text }: { text: string }) {
  return (
    <span className={styles.typewriter} data-typewriter>
      <span className={styles.accessibleText}>{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((character, index) => (
          <span
            key={index}
            className={styles.character}
            style={{ '--typing-index': index } as CSSProperties}
          >
            {character}
          </span>
        ))}
      </span>
    </span>
  );
}
