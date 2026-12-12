import { MultiSelect } from "@/components/pui/multi-select/multi-select";

const projects = Array.from({ length: 5000 }, (_, index) => ({
  value: String(index + 1),
  label: `Project ${String(index + 1).padStart(4, "0")}`,
  disabled: index === 1,
}));

export function Examples() {
  return (
    <div style={{ width: "min(540px, 100%)", minHeight: 360 }}>
      <MultiSelect label="Projects" options={projects} defaultValue={["1"]}
        description="Choose from 5,000 projects. Use Home and End to jump to either end of the list." />
    </div>
  );
}
