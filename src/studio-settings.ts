import type { PuiThemeOptions } from "./components/pui/theme/theme";

export type Settings = Required<Pick<PuiThemeOptions, "accent" | "density" | "motion" | "scale" | "radius">>;
export const studioDefaults: Settings = { accent: "graphite", scale: 1, density: "default", radius: "medium", motion: "system" };
