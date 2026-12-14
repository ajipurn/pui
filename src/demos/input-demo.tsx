import { IconLink } from "@tabler/icons-react";
import { useState } from "react";
import { Input } from "@/components/pui/input/input";
import s from "./control-demo.module.css";

export function InputDemo() {
  const [slug, setSlug] = useState("orbit-design");
  const valid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Input startAdornment={<IconLink aria-hidden="true" size="1.1em" />} label="Workspace URL" value={slug} onChange={(e) => setSlug(e.target.value)}
        autoCapitalize="none" spellCheck={false} placeholder="workspace-name"
        description={valid ? `example.com/${slug}` : undefined}
        error={!valid ? "Use lowercase letters or numbers separated by hyphens." : undefined} />
    </div>
  );
}
