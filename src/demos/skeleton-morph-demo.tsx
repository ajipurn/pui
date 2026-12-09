import { useEffect, useRef, useState } from "react";
import { MorphBlock, SkeletonMorph } from "@/components/pui/skeleton-morph/skeleton-morph";
import styles from "@/components/pui/skeleton-morph/demo.module.css";
import { LOAD_MS, PAYOUTS, PROFILE } from "./skeleton-morph-data";

function RotateCwIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
  );
}

/** The follow state lives in the demo, so it survives a reload of the card. */
function FollowButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button type="button" className={styles.follow} aria-pressed={on} data-on={on || undefined} onClick={onToggle}>
      <span className={styles.followLabel} data-active={!on || undefined} aria-hidden={on}>
        Follow
      </span>
      <span className={styles.followLabel} data-active={on || undefined} aria-hidden={!on}>
        Following
      </span>
    </button>
  );
}

/** The docs preview: a profile and a payouts card that load for 1.5s, then resolve block by block. */
export function SkeletonMorphDemo() {
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);
  const timer = useRef(0);

  const load = () => {
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLoading(false), LOAD_MS);
  };

  useEffect(() => {
    timer.current = window.setTimeout(() => setLoading(false), LOAD_MS);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <div className={styles.demo} style={{ width: "min(521.625px, 100%)" }}>
      <div className={styles.cards}>
        <SkeletonMorph loading={loading} loadingLabel="Loading profile" className={styles.card}>
          <div className={styles.head}>
            <MorphBlock width={52} height={52} radius="circle">
              <img className={styles.avatar} src={PROFILE.avatar} alt="" width={52} height={52} />
            </MorphBlock>
            <div className={styles.who}>
              <MorphBlock width={124} lines={1} lineHeight={20}>
                <p className={styles.name}>{PROFILE.name}</p>
              </MorphBlock>
              <MorphBlock width={164} lines={1} lineHeight={18}>
                <p className={styles.role}>{PROFILE.role}</p>
              </MorphBlock>
            </div>
          </div>
          <MorphBlock className={styles.full} lines={3} lineHeight={20}>
            <p className={styles.bio}>{PROFILE.bio}</p>
          </MorphBlock>
          <div className={styles.foot}>
            <MorphBlock width={169} lines={1} lineHeight={20}>
              <p className={styles.stats}>
                <span>{PROFILE.followers}</span> followers · <span>{PROFILE.posts}</span> posts
              </p>
            </MorphBlock>
            <MorphBlock width={90} height={36} radius={18}>
              <FollowButton on={following} onToggle={() => setFollowing(!following)} />
            </MorphBlock>
          </div>
        </SkeletonMorph>
        <SkeletonMorph loading={loading} loadingLabel="Loading payouts" className={styles.card}>
          <MorphBlock width={100} lines={1} lineHeight={20}>
            <p className={styles.title}>Recent payouts</p>
          </MorphBlock>
          <ul className={styles.list}>
            {PAYOUTS.map((p) => (
              <li key={p.name} className={styles.row}>
                <MorphBlock width={36} height={36} radius="circle">
                  <img className={styles.avatar} src={p.avatar} alt="" width={36} height={36} />
                </MorphBlock>
                <div className={styles.rowText}>
                  <MorphBlock width={104} lines={1} lineHeight={18}>
                    <p className={styles.rowName}>{p.name}</p>
                  </MorphBlock>
                  <MorphBlock width={76} lines={1} lineHeight={16}>
                    <p className={styles.rowNote} data-scheduled={p.scheduled || undefined}>
                      {p.note}
                    </p>
                  </MorphBlock>
                </div>
                <MorphBlock width={44} lines={1} lineHeight={18}>
                  <p className={styles.amount}>{p.amount}</p>
                </MorphBlock>
              </li>
            ))}
          </ul>
        </SkeletonMorph>
      </div>
      <button type="button" className={styles.reload} disabled={loading} onClick={load}>
        <RotateCwIcon />
        Reload
      </button>
    </div>
  );
}
