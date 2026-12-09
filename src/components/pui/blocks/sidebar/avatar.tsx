import { PEOPLE, type Person } from "./people";
import styles from "./avatar.module.css";

interface AvatarProps {
  person: Person;
  /** Diameter in px, border included. 32 and up gets the larger presence dot. */
  size?: number;
  /** Presence dot: green when online, grey when away. */
  presence?: "online" | "away";
  /** Overrides the image label. */
  label?: string;
  className?: string;
}

/** A round photo with a hairline ring and an optional presence dot. */
export function Avatar({ person, size = 28, presence, label, className }: AvatarProps) {
  const name = label ?? (presence === "online" ? `${person}, online` : presence === "away" ? `${person}, offline` : person);
  return (
    <span
      className={`${styles.avatar}${size >= 32 ? ` ${styles.md}` : ""}${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={name}
    >
      <img className={styles.img} src={PEOPLE[person]} alt="" draggable={false} />
      {presence && <i className={`${styles.status} ${styles[presence]}`} aria-hidden="true" />}
    </span>
  );
}
