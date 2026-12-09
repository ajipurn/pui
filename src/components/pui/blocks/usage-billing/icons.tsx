import type { ReactNode, SVGProps } from "react";

/** Lucide-style stroke icons, drawn inline at the size each slot uses. */
function Stroke({ size, children, ...rest }: { size: number; children: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

type IconProps = { size?: number } & Omit<SVGProps<SVGSVGElement>, "children">;

export const AlertIcon = ({ size = 14, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </Stroke>
);

export const CheckIcon = ({ size = 14, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="M20 6 9 17l-5-5" />
  </Stroke>
);

export const MailIcon = ({ size = 14, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </Stroke>
);

export const CloseIcon = ({ size = 14, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Stroke>
);

export const PlusIcon = ({ size = 14, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </Stroke>
);

export const CardIcon = ({ size = 13, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
    <path d="M6 14h2" />
  </Stroke>
);

export const DownloadIcon = ({ size = 15, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="M12 15V3" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
  </Stroke>
);

export const ArrowRightIcon = ({ size = 13, ...rest }: IconProps) => (
  <Stroke size={size} {...rest}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Stroke>
);

/** Slack's four-colour mark; the off state greys it in CSS. */
export const SlackIcon = ({ size = 14, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 122.8 122.8" aria-hidden="true" {...rest}>
    <path fill="#e01e5a" d="M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" />
    <path fill="#36c5f0" d="M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" />
    <path fill="#2eb67d" d="M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" />
    <path fill="#ecb22e" d="M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" />
  </svg>
);
