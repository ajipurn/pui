# call-insights

A sales call in one card: the call header with a deal-risk badge, talk time by speaker, key moments on a timeline with the quote and a clip player, the AI summary with a copy button, and next steps with owners. The deal risk follows the open next steps unless you pass it. The app passes the call and can hold the selected moment and the done steps. It loads clips through `loadClip`.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `call` | `CallDetails` | required | Title, company, platform, date and length. |
| `speakers` | `CallSpeaker[]` | required | Everyone on the call. Talk time lists your team first. |
| `moments` | `CallMoment[]` | required | Flagged moments in any order. The timeline sorts them by time. An empty array hides the section. |
| `summary` | `string` | required | An empty string shows "No summary for this call yet." |
| `summaryModel` | `string` | – | The model that wrote the summary, shown after the heading. |
| `summaryIcon` | `ReactNode` | – | A 14px mark before the Summary heading, such as the model's logo. |
| `nextSteps` | `CallNextStep[]` | required | |
| `doneStepIds` | `readonly string[]` | – | Ids of the done steps. Controlled: pair it with `onDoneStepIdsChange`. |
| `defaultDoneStepIds` | `readonly string[]` | `[]` | The done steps when `doneStepIds` is not set. |
| `onDoneStepIdsChange` | `(ids: string[], step: CallNextStep) => void` | – | A step was checked or unchecked. Receives every done id in step order and the step that changed. |
| `risk` | `DealRisk` | derived | The deal risk. Without it, every risk step open (two or more) is high, some open is medium, none open is low. |
| `momentId` | `string` | – | The selected moment. Controlled: pair it with `onMomentIdChange`. |
| `defaultMomentId` | `string` | earliest moment | The moment selected first when `momentId` is not set. |
| `onMomentIdChange` | `(id: string, moment: CallMoment) => void` | – | The reader, or the autoplay tour, picked another moment. |
| `autoPlay` | `boolean` | `false` | Once the card is on screen, streams the summary in, then plays each moment's clip in turn. The first press or key stops the tour. Off under reduced motion. |
| `loadClip` | `(moment: CallMoment, signal: AbortSignal) => Promise<void>` | – | Called when a clip is played. The player shows a spinner until the promise settles: resolve to play, reject for "Clip unavailable" with a retry. The signal aborts when the reader cancels or picks another moment. Without it the clip plays at once. |
| `className` | `string` | – | Added to the root `<section>`. |

The player animates the playhead over `moment.clip` seconds. It plays no audio. Start and stop your audio from `loadClip`.

## Types

Exported from `call-insights.tsx`, with `deriveRisk(steps, doneIds)`, the rule the card uses when `risk` is left out.

```ts
type CallSide = "internal" | "external"; // your team, or the customer
type MomentType = "pricing" | "competitor" | "objection";
type DealRisk = "low" | "medium" | "high";

interface CallDetails {
  title: string;
  company: string;
  logo?: ReactNode; // 20px, drawn in currentColor; the company's first letter without one
  platform?: string;
  platformMark?: ReactNode; // 14px
  date: string; // shown as given
  duration: number; // seconds
}

interface CallSpeaker {
  id: string;
  name: string;
  title?: string;
  avatar?: string; // image URL; initials without one
  side: CallSide;
  talk: number; // talk time on any scale; shares are normalised to 100
}

interface CallMoment {
  id: string;
  type: MomentType;
  at: number; // seconds into the call
  speakerId: string;
  quote: string;
  clip: number; // clip length in seconds
  peaks?: number[]; // waveform bar heights in percent, left to right; flat bars without it
}

interface CallNextStep {
  id: string;
  label: string;
  ownerId: string; // a speaker id
  due: string; // shown as given
  risk?: boolean; // whether the open step keeps the deal at risk; defaults to true
}
```

## Usage

```tsx
import { CallInsights } from "@/components/pui/blocks/call-insights/call-insights";

function CallPage({ call, recording }: { call: CallRecord; recording: Recording }) {
  const [done, setDone] = useState(call.steps.filter((s) => s.done).map((s) => s.id));
  return (
    <CallInsights
      call={call.details}
      speakers={call.speakers}
      moments={call.moments}
      summary={call.summary ?? ""}
      summaryModel="Claude Sonnet 5.5"
      nextSteps={call.steps}
      doneStepIds={done}
      onDoneStepIdsChange={(ids, step) => {
        setDone(ids);
        api.setStepDone(call.id, step.id, ids.includes(step.id));
      }}
      loadClip={(moment, signal) => recording.playFrom(moment.at, moment.clip, signal)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `call`, `speakers`, `moments`, `summary` and `nextSteps` are required. They defaulted to a sample Ramp call, which moved to `src/demos/data/call-insights.ts` with its avatars and logos.
- `summaryModel` has no default (it was "Claude Sonnet 5.5"). The Claude mark before Summary is the `summaryIcon` prop and shows only when you pass it.
- `autoPlay` defaults to `false` (it was `true`). With it off, the summary shows at once instead of streaming in.
- `CallNextStep.done` is gone. Pass done steps as `defaultDoneStepIds`, or control them with `doneStepIds`. `onNextStepChange(step, done)` is replaced by `onDoneStepIdsChange(ids, step)`.
- `onMomentChange(moment)` is replaced by `onMomentIdChange(id, moment)`, and the new `momentId` controls the selection.
- `deriveRisk(steps, done)` takes the done ids (any iterable of strings) instead of a record of booleans.
- Without `loadClip`, a clip plays at once. It used to fake a 280 ms load and announce "Simulated, no audio".
- A moment without `peaks` draws flat bars. The block used to trace the sample's peaks or make up a speech-like shape.
- The next-step checkbox is pui's `Checkbox` and the copy button is pui's `IconButton`, so both take pui's look. The card's corner reads `--pui-radius-panel`.
