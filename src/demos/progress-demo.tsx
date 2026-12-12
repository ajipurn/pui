import { useState } from "react";
import { Button } from "@/components/pui/button/button";
import { Progress } from "@/components/pui/progress/progress";
import s from "./control-demo.module.css";

export function ProgressDemo() {
  const [count, setCount] = useState(2);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Progress label="Review checklist" showValue value={count} max={5} valueLabel={count + " of 5"} />
      <div className={s.row}>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>Start over</Button>
        <Button size="sm" disabled={count === 5} onClick={() => setCount(count + 1)}>Mark complete</Button>
      </div>
    </div>
  );
}
