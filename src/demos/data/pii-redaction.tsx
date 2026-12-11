// The gallery's sample conversation for PiiRedaction: a double charge support request with a Luhn-valid test card.
import { useId, type SVGProps } from "react";
import type { PiiRedactionModel, PiiRedactionUser } from "@/components/pui/pii-redaction/pii-redaction";

type IconProps = SVGProps<SVGSVGElement>;

/** The Claude mark, in its brand colour. */
export const ClaudeMark = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true" focusable="false" style={{ color: "#D97757" }} {...p}>
    <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
  </svg>
);

/** Sample avatar: soft colour fields under a blur, copied from the docs page's portrait. */
const AVATAR_STOPS: [number, number][] = [[0, 1], [0.15, 0.966], [0.3, 0.868], [0.45, 0.712], [0.6, 0.512], [0.72, 0.334], [0.84, 0.16], [1.0, 0.0]];
const AVATAR_FIELDS: [number, number, number, string][] = [[39.0, -1.4, 95.5, '#eca45c'], [6.5, 59.7, 89.1, '#3153fe'], [66.0, 48.1, 84.5, '#f3dd70'], [64.3, 28.4, 82.1, '#3f96ed'], [58.9, 86.8, 73.7, '#3f96ed'], [75.7, 63.5, 64.6, '#3153fe'], [57.6, 60.3, 51.6, '#3f96ed'], [30.4, 23.4, 49.7, '#eca45c'], [67.2, 34.3, 45.4, '#f3dd70'], ];
/** A faint white highlight on top. */
const AVATAR_HIGHLIGHT = { cx: 21.7, cy: 32.3, r: 43.2 };

export function SofiaAvatar() {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        {AVATAR_FIELDS.map(([cx, cy, r, color], i) => (
          <radialGradient key={i} id={`${id}-${i}`} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
            {AVATAR_STOPS.map(([offset, opacity]) => (
              <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
            ))}
          </radialGradient>
        ))}
        <radialGradient id={`${id}-h`} cx={AVATAR_HIGHLIGHT.cx} cy={AVATAR_HIGHLIGHT.cy} r={AVATAR_HIGHLIGHT.r} gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`} x="0" y="0" width="100" height="100" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="11" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="1 1" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter={`url(#${id}-blur)`}>
        <rect x="-55" y="-55" width="210" height="210" fill="#3f96ed" />
        {AVATAR_FIELDS.map((_, i) => (
          <rect key={i} x="-55" y="-55" width="210" height="210" fill={`url(#${id}-${i})`} />
        ))}
        <rect x="-55" y="-55" width="210" height="210" fill={`url(#${id}-h)`} />
      </g>
    </svg>
  );
}

export const piiSampleMessage =
  "Hi, this is Sofia Ramirez. I was charged twice for my October 24 order on the card 4539 1488 0343 6467. Could you refund the duplicate $48.00? You can reach me at sofia.ramirez@fastmail.com or +1 415 555 0132.";

export const piiSampleNames = ["Sofia Ramirez"];

/** The simulated reply, placeholders included, as the model would send it. */
export const piiSampleReply =
  "Thanks, [NAME_1]. I can see two charges of $48.00 on [CARD_1] from October 24, and the second one is a duplicate. I have started a refund, which usually lands in 3 to 5 business days. A confirmation is on its way to [EMAIL_1], and we will text [PHONE_1] if we need anything else.";

export const piiSampleUser: PiiRedactionUser = { name: "Sofia Ramirez", avatar: <SofiaAvatar /> };

export const piiSampleModel: PiiRedactionModel = { name: "Claude Sonnet 5.5", mark: <ClaudeMark /> };

/** A second conversation for the examples: an order note with a very long email and no card, from a person without an avatar. */
export const exampleMessage =
  "Please ship order 55812 to my office instead. I'm Kwame Mensah-Bonsu, reach me at kwame.mensah-bonsu.procurement.department@northwind-industrial-supplies.example.com if anything changes.";

export const exampleUser: PiiRedactionUser = { name: "Kwame Mensah-Bonsu" };

export const exampleModel: PiiRedactionModel = { name: "Support assistant (internal, fine-tuned for order changes)" };

export const exampleReply =
  "Done, [NAME_1]. Order 55812 now ships to your office, and I will write to [EMAIL_1] if the delivery date moves.";
