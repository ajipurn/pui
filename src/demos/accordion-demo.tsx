import { Accordion } from "@/components/pui/accordion/accordion";

export function AccordionDemo() {
  return (
    <div style={{ width: "min(460px, 100%)" }}>
      <Accordion items={[
        {
          title: "What is included?",
          content: "A focused set of accessible primitives, with sensible keyboard behavior and motion that respects reduced motion preferences.",
        },
        { title: "Can I use this in a product?", content: "Yes. Copy the component source and adjust the tokens to fit your product." },
      ]} />
    </div>
  );
}
