import { strict as assert } from "node:assert";

export async function checkRadius({ page, go }) {
  const presets = { none: 0, small: 4, medium: 8, large: 12, full: 20 };
  for (const [key, selector] of [
    ["search-field", 'input[type="search"]'],
    ["textarea", "textarea"],
    ["segmented-control", '[data-slot="segments"]'],
  ]) {
    await go(key);
    const control = page.locator("#preview").locator(selector).first();
    for (const [preset, expected] of Object.entries(presets)) {
      for (const scale of [0.8, 1, 1.2]) {
        const { outer, inner, inset } = await control.evaluate((node, { preset, scale }) => {
          const scope = node.closest("[data-pui-theme]");
          scope.dataset.puiRadius = preset;
          scope.style.setProperty("--pui-scale", scale);
          const radius = (el) => Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius), el.getBoundingClientRect().height / 2);
          const segment = node.querySelector('[data-slot="segment"]');
          const style = getComputedStyle(node);
          return {
            outer: radius(node),
            inner: segment && radius(segment),
            inset: parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth),
          };
        }, { preset, scale });
        const label = key + " " + preset + " at " + scale;
        assert.ok(Math.abs(outer - expected * scale) < 0.1, label + " outer radius " + outer);
        if (inner !== null) assert.ok(Math.abs(inner - Math.max(0, outer - inset)) < 0.1, label + " inner radius " + inner);
      }
    }
  }
  console.log("ok    search, multiline and segmented control corners across five presets and three scales");
}
