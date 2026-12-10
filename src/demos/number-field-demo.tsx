import { useState } from "react";
import { NumberField } from "@/components/pui/number-field/number-field";
import styles from "./number-field-demo.module.css";

/** Prices observed on the uiarc.dev preview: each seat adds $12 a month and each guest pass $4 (8 seats and 1 pass read $100). */
const SEAT_PRICE = 12;
const PASS_PRICE = 4;

/** A plan builder: seats scrub from the label and price the plan; guest passes stop at three. */
export function NumberFieldDemo() {
  const [seats, setSeats] = useState(8);
  const [passes, setPasses] = useState(1);
  const total = seats * SEAT_PRICE + passes * PASS_PRICE;

  return (
    <div className={styles.demo}>
      <div className={styles.surface}>
        <div className={styles.fields}>
          <NumberField
            label="Seats"
            value={seats}
            onValueChange={setSeats}
            min={1}
            max={10}
            suffix={(n) => (n === 1 ? " seat" : " seats")}
            scrub
            description={`$${total} per month, billed monthly`}
          />
          <NumberField
            label="Guest passes"
            value={passes}
            onValueChange={setPasses}
            min={0}
            max={3}
            size="sm"
            description={`$${PASS_PRICE} each, up to 3 per workspace`}
          />
        </div>
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
