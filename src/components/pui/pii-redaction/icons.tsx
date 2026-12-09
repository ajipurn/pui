// Icons and marks drawn as inline SVG copied from the rendered docs page. All decorative.
import { useId, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const Lucide = ({ size = 16, children, ...props }: IconProps & { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const UserRoundIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </Lucide>
);
export const AtSignIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </Lucide>
);
export const PhoneIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </Lucide>
);
export const CreditCardIcon = (p: IconProps) => (
  <Lucide size={14} {...p}>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
    <path d="M6 14h2" />
  </Lucide>
);
export const ShieldCheckIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </Lucide>
);
export const ScanTextIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 8h8" />
    <path d="M7 12h10" />
    <path d="M7 16h6" />
  </Lucide>
);
export const SquareIcon = (p: IconProps) => (
  <Lucide size={12} fill="currentColor" strokeWidth="2" {...p}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
  </Lucide>
);
export const CircleCheckIcon = (p: IconProps & { size?: number }) => (
  <Lucide {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </Lucide>
);
export const CircleAlertIcon = (p: IconProps) => (
  <Lucide {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </Lucide>
);
export const SendIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
    <path d="M6 12h16" />
  </Lucide>
);
export const RotateCcwIcon = (p: IconProps) => (
  <Lucide {...p}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Lucide>
);

/** The status spinner: a faint ring with a quarter arc that turns. */
export const Spinner = (p: IconProps) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...p}>
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.75" />
    <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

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
