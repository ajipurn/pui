import { StrokeIcon, type IconProps } from "../../lib/icons";

/* Lucide-style stroke icons, drawn inline at the size each slot uses. Check, alert and download come from lib/icons. */

export const MailIcon = ({ size = 14, ...rest }: IconProps) => (
  <StrokeIcon size={size} {...rest}>
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </StrokeIcon>
);

export const CloseIcon = ({ size = 14, ...rest }: IconProps) => (
  <StrokeIcon size={size} {...rest}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </StrokeIcon>
);

export const PlusIcon = ({ size = 14, ...rest }: IconProps) => (
  <StrokeIcon size={size} {...rest}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </StrokeIcon>
);

export const CardIcon = ({ size = 13, ...rest }: IconProps) => (
  <StrokeIcon size={size} {...rest}>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
    <path d="M6 14h2" />
  </StrokeIcon>
);

export const ArrowRightIcon = ({ size = 13, ...rest }: IconProps) => (
  <StrokeIcon size={size} {...rest}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </StrokeIcon>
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
