# pii-redaction

A guardrail card that redacts personal data before a prompt reaches a model. Scan marks each name, email, phone number, and card number in the message and swaps it for a numbered placeholder such as `[EMAIL_1]`. Send passes the safe prompt to the app's `onSend`, and the reply comes back with the values put back in. The app owns the message, the model call, and what it does with the results; the card animates what it is given and makes up nothing.

The built-in detector is real logic, not canned matches. It finds emails, card numbers (13 to 19 digits that pass the Luhn check), phone numbers (7 to 15 digits, never an ISO date), every name in `names`, and names in introductions such as "I'm Ana" or "this is Sofia Ramirez". Pass `detect` to use your own.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `onSend` | `(prompt: string, signal: AbortSignal) => Promise<string>` | required | Called with the safe prompt when the user presses Send or Retry. The request starts at once; the card shows Waiting until the Promise settles. Resolve with the model's reply, placeholders included. A rejection shows the error's `message` with Retry. Stop, Reset, and unmount abort `signal`. |
| `model` | `PiiRedactionModel` | required | Names the model in the flow and the reply header. |
| `user` | `PiiRedactionUser` | required | The person whose message is checked: the avatar in the flow. |
| `message` | `string` | – | The message, when the app owns it. |
| `defaultMessage` | `string` | `""` | The first message when the card owns it. Empty shows the placeholder and disables Scan. |
| `onMessageChange` | `(message: string) => void` | – | Called as the user types. |
| `editable` | `boolean` | `true` | `false` shows the message as text, with no field. |
| `names` | `string[]` | `[]` | Names to redact wherever they appear, on top of the names found in introductions. |
| `detect` | `(text: string, signal: AbortSignal) => PiiMatch[] \| Promise<PiiMatch[]>` | the built-in detector | Replaces the detector. Of overlapping matches, the one that starts first is kept. |
| `onRedact` | `(result: { prompt: string; entities: PiiEntity[] }) => void` | – | Called when a scan finishes, with the safe prompt and every redacted value. |
| `onReply` | `(reply: { raw: string; restored: string }) => void` | – | Called when the reply is restored, with the reply as the model sent it and with the values put back. |
| `onPhaseChange` | `(phase: PiiRedactionPhase) => void` | – | Called on every phase change after mount. |
| `showOriginal` | `boolean` | – | Show the original message instead of the safe prompt, when the app owns it. |
| `defaultShowOriginal` | `boolean` | `false` | The first value when the card owns it. |
| `onShowOriginalChange` | `(show: boolean) => void` | – | Called when the user flips Show original. |
| `ref` | `Ref<PiiRedactionHandle>` | – | Scan, send, and reset from outside, as the buttons do. |
| `className` | `string` | – | Added to the root. |

## Types

All exported from `pii-redaction.tsx`, with the pure helpers `detectPii`, `redactPii`, and `restorePii`, which also run on a server.

```ts
type PiiType = "name" | "email" | "phone" | "card";
interface PiiMatch { type: PiiType; start: number; end: number }   // end is exclusive
interface PiiEntity extends PiiMatch { value: string; token: string }  // token: the placeholder, such as "[EMAIL_1]"

type PiiRedactionPhase = "idle" | "scanning" | "redacted" | "sending" | "thinking" | "streaming" | "restoring" | "done" | "error";

interface PiiRedactionModel { name: string; mark?: ReactNode }    // without a mark, a generic bot icon
interface PiiRedactionUser { name: string; avatar?: ReactNode }   // without an avatar, a generic person icon

interface PiiRedactionHandle {
  scan: () => void;   // does nothing while the message is empty
  send: () => void;   // does nothing before a scan has finished
  reset: () => void;  // back to the message, keeping its text
}
```

## Usage

```tsx
import { PiiRedaction } from "@/components/pui/pii-redaction/pii-redaction";

function SupportDraft({ draft, agent, customer }: { draft: string; agent: Agent; customer: Customer }) {
  const [message, setMessage] = useState(draft);
  return (
    <PiiRedaction
      message={message}
      onMessageChange={setMessage}
      names={[customer.fullName]}
      model={{ name: "Claude Sonnet 5.5", mark: <ClaudeLogo /> }}
      user={{ name: agent.name, avatar: <img src={agent.avatarUrl} alt="" /> }}
      onSend={async (prompt, signal) => {
        const res = await fetch("/api/complete", { method: "POST", body: JSON.stringify({ prompt }), signal });
        if (!res.ok) throw new Error("The model is unavailable. Try again in a minute.");
        return (await res.json()).text;
      }}
      onRedact={({ entities }) => audit.log("pii_redacted", { count: entities.length })}
      onReply={({ restored }) => insertIntoReply(restored)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `onSend`, `model`, and `user` are required. `send` is renamed `onSend`, and the card no longer answers with a simulated reply when it is missing, so the Simulated tag and its announcement are gone.
- The sample is gone: `defaultMessage` defaults to `""`, `names` to `[]`, and `piiSampleMessage` is no longer exported. The gallery's sample conversation, the Claude mark, and the sample avatar live in `src/demos/data/pii-redaction.tsx`.
- `autoPlay` is gone. The card no longer presses Scan, Send, and Reset on a loop; the gallery's tour lives in `src/demos/pii-redaction-simulation.ts` and drives the card through `ref`.
- `onSend` is called as soon as Send is pressed. It used to start after the 460 ms hop to the model.
- The buttons and the Show original switch are pui's `Button` (size `sm`) and `Switch`. The Show original switch is pui's `size="sm"` (v0.4.0), on a 32px row.
- Before the first reply, the reply well holds its 90px minimum instead of the height of the sample reply, so the card grows once when the first reply arrives.
