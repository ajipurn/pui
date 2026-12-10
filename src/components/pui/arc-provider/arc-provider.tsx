// The package entry `pui/arc-provider`. The provider lives in lib/ because components import it from there; re-exporting the same
// module keeps one React context, so a router Link set here reaches every Arc component.
export * from "../lib/arc-provider";
