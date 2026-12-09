import { UsageBilling } from "@/components/pui/blocks/usage-billing/usage-billing";

/**
 * The block is its own demo. It sits on the docs preview's canvas (the block itself is transparent),
 * at the preview's width: 864px of block inside 14px of padding.
 */
export function UsageBillingDemo() {
  return (
    <div
      style={{
        width: "min(894px, 100%)",
        padding: 14,
        border: "1px solid light-dark(oklch(0.935 0 0), oklch(0.29 0 0))",
        borderRadius: 20,
        background: "light-dark(oklch(0.978 0 0), oklch(0.26 0 0))",
      }}
    >
      <UsageBilling />
    </div>
  );
}
