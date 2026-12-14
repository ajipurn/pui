import { useState } from "react";
import { IconAlertCircle, IconAlertTriangle, IconCheck, IconCircleDashed, IconInfoCircle } from "@tabler/icons-react";
import { Badge, type BadgeColor, type BadgeTone } from "@/components/pui/badge/badge";
import { Button } from "@/components/pui/button/button";
import s from "./badge-demo.module.css";

const plans: [BadgeTone, string][] = [
  ["neutral", "Design system"], ["info", "Beta"], ["success", "Paid"], ["warning", "Trial ends soon"], ["danger", "Overdue"],
];
const services: [BadgeTone, string][] = [
  ["neutral", "Archived"], ["info", "Syncing"], ["success", "Live"], ["warning", "Delayed"], ["danger", "Down"],
];
const methods: [BadgeColor, string][] = [["teal", "GET"], ["sky", "POST"], ["orchid", "PUT"], ["violet", "PATCH"], ["rose", "DELETE"]];

/** Every tone at three sizes, with icons, dots and categorical colours; one review badge morphs when it is approved. */
export function BadgeDemo() {
  const [approved, setApproved] = useState(false);
  return (
    <div className={s.demo}>
      <div className={s.rows}>
        <div className={s.row}>{plans.map(([tone, label]) => <Badge key={label} size="lg" tone={tone}>{label}</Badge>)}</div>
        <div className={s.row}>
          <Badge icon={<IconCircleDashed aria-hidden="true" />}>Draft</Badge>
          {approved ? <Badge tone="success" icon={<IconCheck aria-hidden="true" />}>Approved</Badge> : <Badge tone="info" icon={<IconInfoCircle aria-hidden="true" />}>In review</Badge>}
          <Badge tone="success" icon={<IconCheck aria-hidden="true" />}>Ready</Badge>
          <Badge tone="warning" icon={<IconAlertTriangle aria-hidden="true" />}>Needs attention</Badge>
          <Badge tone="danger" icon={<IconAlertCircle aria-hidden="true" />}>Failed</Badge>
        </div>
        <div className={s.row}>{services.map(([tone, label]) => <Badge key={label} size="sm" tone={tone} dot>{label}</Badge>)}</div>
        <div className={s.row}>{methods.map(([color, label]) => <Badge key={label} color={color} className={s.method}>{label}</Badge>)}</div>
      </div>
      <Button variant="secondary" size="sm" onClick={() => setApproved(!approved)}>{approved ? "Reopen review" : "Approve review"}</Button>
    </div>
  );
}
