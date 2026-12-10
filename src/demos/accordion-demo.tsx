import { Accordion } from "@/components/pui/accordion/accordion";
import styles from "./accordion-demo.module.css";

const ITEMS = [
  {
    title: "What is included?",
    content: "A focused set of accessible primitives, with sensible keyboard behavior and motion that respects reduced motion preferences.",
  },
  { title: "Can I use this in a product?", content: "Yes. Copy the component source and adjust the tokens to fit your product." },
];

/** The uiarc.dev preview: two questions, the first open; opening one closes the other. */
export function AccordionDemo() {
  return (
    <div className={styles.preview}>
      <Accordion items={ITEMS} />
    </div>
  );
}
