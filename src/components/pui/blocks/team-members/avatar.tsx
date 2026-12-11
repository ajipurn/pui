import { initials } from "./model";
import styles from "./avatar.module.css";

/** A round 36px photo, or the name's initials without one, with a hairline ring and, when online, a presence dot ringed in the surface colour. */
export function Avatar({ name, photo, online }: { name: string; photo?: string; online?: boolean }) {
  return (
    <span className={`${styles.avatar} ${styles.md}`} role="img" aria-label={online ? `${name}, online` : name}>
      {photo ? <img alt="" loading="lazy" decoding="async" src={photo} /> : <span className={styles.initials} aria-hidden="true">{initials(name)}</span>}
      {online && <i className={`${styles.status} ${styles.online}`} aria-hidden="true" />}
    </span>
  );
}
