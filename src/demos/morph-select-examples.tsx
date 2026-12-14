import { IconServer } from "@tabler/icons-react";
import { MorphSelect } from "@/components/pui/morph-select/morph-select";

const server = <IconServer aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />;
const regions = [
  ["Singapore", "SIN"], ["Tokyo", "NRT"], ["Frankfurt", "FRA"],
  ["Virginia", "IAD"], ["São Paulo", "GRU"],
];
const nodes = regions.map(([label, code], region) => ({
  label,
  options: Array.from({ length: 1000 }, (_, index) => {
    const id = String(region * 1000 + index + 1).padStart(4, "0");
    return {
      value: id, label: `Node ${id}`, icon: server, meta: code,
      keywords: label, disabled: index === 1,
    };
  }),
}));

export function Examples() {
  return (
    <div style={{ width: "min(340px, 100%)", minHeight: 420 }}>
      <p style={{ fontSize: "var(--pui-text-sm)", color: "var(--pui-text-secondary)", margin: "0 0 16px" }}>
        Search 5,000 nodes by region, airport code or node number.
      </p>
      <MorphSelect label="Deployment target" items={nodes} name="node" defaultValue="0001"
        panelWidth={288} searchPlaceholder="Find a node or region" />
    </div>
  );
}
