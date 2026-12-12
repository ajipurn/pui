import { useState } from "react";
import { Breadcrumb } from "@/components/pui/breadcrumb/breadcrumb";
import { Button } from "@/components/pui/button/button";
import s from "./control-demo.module.css";

const folders = ["Workspace", "Orbit", "Design files"];
export function BreadcrumbDemo() {
  const [depth, setDepth] = useState(folders.length);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Breadcrumb ariaLabel="Project path" items={folders.slice(0, depth).map((label, index) => ({
        label, onClick: index + 1 === depth ? undefined : () => setDepth(index + 1),
      }))} />
      {depth < folders.length && <Button variant="secondary" size="sm" onClick={() => setDepth(depth + 1)}>Open {folders[depth]}</Button>}
    </div>
  );
}
