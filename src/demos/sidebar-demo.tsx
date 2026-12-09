import { useEffect, useState, type JSX } from "react";
import { DocsSidebar, InboxSidebar, SIDEBAR_VARIANTS, SidebarRail, WorkspaceSidebar } from "@/components/pui/blocks/sidebar/sidebar";

type VariantId = (typeof SIDEBAR_VARIANTS)[number]["id"];

/** Each variant as the docs preview frames it. */
const VARIANTS: Record<VariantId, () => JSX.Element> = {
  "sidebar-rail": () => <SidebarRail />,
  // The workspace preview stands the sidebar alone in a 704px tall frame.
  "workspace-sidebar": () => (
    <div style={{ display: "flex", height: 704, maxWidth: "100%" }}>
      <WorkspaceSidebar />
    </div>
  ),
  "inbox-sidebar": () => <InboxSidebar />,
  "docs-sidebar": () => <DocsSidebar />,
};

function readVariant(): VariantId {
  const v = new URLSearchParams(location.search).get("variant");
  return SIDEBAR_VARIANTS.some((x) => x.id === v) ? (v as VariantId) : "sidebar-rail";
}

/** The docs page shows one variant at a time behind a segmented switch; the preview is 864px at its widest. */
export function SidebarDemo() {
  const [variant, setVariant] = useState<VariantId>(readVariant);
  useEffect(() => {
    const url = new URL(location.href);
    url.searchParams.set("variant", variant);
    history.replaceState(null, "", url);
  }, [variant]);
  const Variant = VARIANTS[variant];
  return (
    <div style={{ display: "grid", gap: 16, width: "min(864px, 100%)" }}>
      <div className="periods" role="group" aria-label="Variant" style={{ justifySelf: "start" }}>
        {SIDEBAR_VARIANTS.map((v) => (
          <button key={v.id} type="button" className="period" aria-pressed={variant === v.id} onClick={() => setVariant(v.id)}>
            {v.label}
          </button>
        ))}
      </div>
      <div data-variant-layer={variant}>
        <Variant key={variant} />
      </div>
    </div>
  );
}
