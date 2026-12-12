import { LockKeyhole } from "lucide-react";
import { Badge } from "@/components/pui/badge/badge";
import s from "./control-demo.module.css";

export function BadgeDemo() {
  return (
    <div className={s.actions}>
      <div className={s.row}>
        <Badge size="sm" outline>Draft</Badge>
        <Badge icon={<LockKeyhole size="1em" />}>Private</Badge>
        <Badge pill size="lg" dot>In review</Badge>
      </div>
      <div className={s.row}>
        <Badge tone="success" dot>Published</Badge>
        <Badge tone="info">Scheduled</Badge>
        <Badge tone="warning">Needs review</Badge>
        <Badge tone="danger">Blocked</Badge>
      </div>
    </div>
  );
}
