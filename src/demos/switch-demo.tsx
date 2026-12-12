import { Switch } from "@/components/pui/switch/switch";
import s from "./control-demo.module.css";

export function SwitchDemo() {
  return (
    <div className={s.stack}>
      <div className={s.row}><label htmlFor="mentions">Mentions</label><Switch id="mentions" defaultChecked /></div>
      <div className={s.row}><label htmlFor="thread">Thread replies</label><Switch id="thread" /></div>
      <div className={s.row}><label htmlFor="security">Security alerts</label><Switch id="security" defaultChecked disabled /></div>
    </div>
  );
}
