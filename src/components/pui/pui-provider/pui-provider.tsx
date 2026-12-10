// The package entry `pui/pui-provider`. The provider lives in lib/ because components import it from there; re-exporting the same
// module keeps one React context, so a router Link set here reaches every Arc component.
export * from "../lib/pui-provider";
