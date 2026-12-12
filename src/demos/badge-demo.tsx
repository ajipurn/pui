import { Ban, Clock3, LockKeyhole, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/pui/badge/badge";
import s from "./control-demo.module.css";

export function BadgeDemo() {
  return (
    <div className={`${s.actions} ${s.surface}`}>
      <div className={s.row}>
        <Badge size="sm" outline>Draft</Badge>
        <Badge icon={<LockKeyhole size="1em" />}>Private</Badge>
        <Badge pill size="lg" dot>In review</Badge>
      </div>
      <div className={s.row}>
        <Badge tone="success" dot>Published</Badge>
        <Badge tone="info" icon={<Clock3 size="1em" />}>Scheduled</Badge>
        <Badge tone="warning" icon={<TriangleAlert size="1em" />}>Needs review</Badge>
        <Badge tone="danger" icon={<Ban size="1em" />}>Blocked</Badge>
      </div>
    </div>
  );
}
