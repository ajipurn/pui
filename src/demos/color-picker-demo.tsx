import type { CSSProperties } from "react";
import { ColorPicker, type ColorSwatch } from "@/components/pui/color-picker/color-picker";

// The layout of the Color picker preview on uiarc.dev, read from its rendered styles: the swatch sits at the top of a 460px stage, in a column
// as wide as the panel, so the open panel lands centred. The stage also carries uiarc's page typography, which the preview inherits.
const demo: CSSProperties = { display: "grid", width: "100%", minHeight: 460, paddingTop: 8, placeItems: "start center", fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };
const anchor: CSSProperties = { display: "flex", width: "min(19rem, calc(100vw - 32px))", maxWidth: "100%" };

// The saved colours, in order, from the preview's swatch labels.
const SWATCHES: ColorSwatch[] = [
  { id: "blue", color: "#2F6BFF" },
  { id: "red", color: "#E5484D" },
  { id: "green", color: "#2E7D4F" },
  { id: "amber", color: "#F5B83D" },
  { id: "violet", color: "#7B4BD1" },
];

/** An accent colour, checked for contrast against white, with five saved swatches. */
export function ColorPickerDemo() {
  return (
    <div style={demo}>
      <div style={anchor}>
        <ColorPicker label="Accent" defaultValue="#2F6BFF" background="#FFFFFF" defaultSwatches={SWATCHES} />
      </div>
    </div>
  );
}
