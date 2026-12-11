import { StrokeIcon } from "../../lib/icons";

/* Lucide-style stroke icons, drawn as the original renders them. Check, alert and download come from lib/icons. */

export const AlertCircleIcon = () => (
  <StrokeIcon size={12}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </StrokeIcon>
);

export const ClockIcon = () => (
  <StrokeIcon size={12}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6h4" />
  </StrokeIcon>
);

