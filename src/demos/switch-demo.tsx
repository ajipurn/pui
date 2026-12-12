import { AtSign, MessagesSquare, ShieldCheck } from "lucide-react";
import { Switch } from "@/components/pui/switch/switch";
import s from "./control-demo.module.css";

export function SwitchDemo() {
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <div className={s.row}><label className={s.item} htmlFor="mentions"><AtSign size="1.1em" aria-hidden />Mentions</label><Switch id="mentions" defaultChecked /></div>
      <div className={s.row}><label className={s.item} htmlFor="thread"><MessagesSquare size="1.1em" aria-hidden />Thread replies</label><Switch id="thread" /></div>
      <div className={s.row}><label className={s.item} htmlFor="security"><ShieldCheck size="1.1em" aria-hidden />Security alerts</label><Switch id="security" defaultChecked disabled /></div>
    </div>
  );
}
