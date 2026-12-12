import { Accordion } from "@/components/pui/accordion/accordion";
import s from "./control-demo.module.css";

export function AccordionDemo() {
  return (
    <div className={s.stack}>
      <Accordion items={[
        { title: "Who can see this project?", content: "Only people you invite can open a private project." },
        { title: "Can I change access later?", content: "Open project settings and choose a new visibility level." },
        { title: "What happens to shared links?", content: "Existing links follow the current visibility setting." },
      ]} />
    </div>
  );
}
