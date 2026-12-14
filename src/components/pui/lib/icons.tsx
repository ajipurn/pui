import type { ReactNode, SVGProps } from "react";

export type IconProps = { size?: number } & Omit<SVGProps<SVGSVGElement>, "children">;

/** A Lucide-style stroke icon on a 24-unit grid, drawn inline at `size` px and hidden from assistive tech. */
export function StrokeIcon({ size = 16, strokeWidth = "var(--pui-icon-stroke, 2)", children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      data-pui-icon=""
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const CheckIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M20 6 9 17l-5-5" />
  </StrokeIcon>
);

export const DownloadIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 15V3" />
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
  </StrokeIcon>
);

export const AlertTriangleIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </StrokeIcon>
);
