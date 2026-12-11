import type { SidebarPerson } from "./model";
import styles from "./avatar.module.css";

interface AvatarProps {
  person: SidebarPerson;
  /** Diameter in px, border included. 32 and up gets the larger presence dot. */
  size?: number;
  /** Presence dot: green when online, grey when away. */
  presence?: "online" | "away";
  /** Overrides the image label. */
  label?: string;
  className?: string;
}

/** The first letter of the first two words: "Design Awards Guild" draws as DA. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => [...word][0].toUpperCase())
    .join("");

/** A round photo, or the person's initials, with a hairline ring and an optional presence dot. */
export function Avatar({ person, size = 28, presence, label, className }: AvatarProps) {
  const { name, avatar } = person;
  const text = label ?? (presence === "online" ? `${name}, online` : presence === "away" ? `${name}, offline` : name);
  return (
    <span
      className={`${styles.avatar}${size >= 32 ? ` ${styles.md}` : ""}${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={text}
    >
      {avatar ? (
        <img className={styles.img} src={avatar} alt="" draggable={false} />
      ) : (
        <span className={styles.initials} aria-hidden="true">
          {initials(name)}
        </span>
      )}
      {presence && <i className={`${styles.status} ${styles[presence]}`} aria-hidden="true" />}
    </span>
  );
}
