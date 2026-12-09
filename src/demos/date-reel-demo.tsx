import { DateReel } from "@/components/pui/date-reel/date-reel";

const TODAY = new Date(2026, 8, 24);
const TOMORROW_AT_NINE = new Date(2026, 8, 25, 9, 0);

/** The docs preview simulates scheduling: the send settles after 900ms. */
const schedule = () => new Promise<void>((resolve) => setTimeout(resolve, 900));

/** The docs preview at its own width: a 520px card. */
export function DateReelDemo() {
  return (
    <div style={{ display: "grid", width: "min(520px, 100%)" }}>
      <DateReel title="Send later" today={TODAY} defaultValue={TOMORROW_AT_NINE} onConfirm={schedule} />
    </div>
  );
}
