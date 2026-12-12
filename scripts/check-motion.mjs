import { strict as assert } from "node:assert";

// Sample the rendered frames inside the page so transport latency can't hide a short transition.
export async function checkMotion({ page, go, reduced = false }) {
  const stage = page.locator("#preview .stage-frame");
  const samples = [
    ["segmented-control", '[aria-pressed="false"]:enabled', '[aria-pressed="true"]', "marker"],
    ["tabs", '[role="tab"]:enabled[aria-selected="false"]', '[aria-selected="true"]', "marker"],
    ["calendar", '[aria-label="Next month"]', '[role="grid"]', "month"],
    ["pagination", '[aria-label="Page 5"]', '[aria-current="page"]', "position"],
    ["sortable-data-table", 'th:last-child button', 'tbody tr', "position"],
    ["checkbox", '[data-slot="checkbox"][data-state="unchecked"]:enabled', '[data-slot="checkbox"]', "fill"],
  ];
  for (const [key, trigger, target, type] of samples) {
    await go(key);
    const frames = await stage.evaluate(async (root, [trigger, target, type]) => {
      const button = root.querySelector(trigger);
      if (button.role === "tab") button.focus();
      else button.click();
      const frames = [];
      for (let i = 0; i < 8; i++) {
        await new Promise(requestAnimationFrame);
        const nodes = Array.from(root.querySelectorAll(target));
        frames.push(Math.max(...nodes.map((node) => {
          if (type === "month") return Math.abs(parseFloat(getComputedStyle(node.parentElement).translate) || 0);
          if (type === "fill") {
            // How far the growing fill still is from covering the box.
            const fill = getComputedStyle(node, "::before");
            if (fill.visibility === "hidden" || +fill.opacity === 0) return 0;
            return (1 - (fill.scale === "none" ? 1 : parseFloat(fill.scale))) * node.offsetWidth;
          }
          const style = getComputedStyle(node, type === "marker" ? "::after" : null);
          if (style.transform === "none") return 0;
          const matrix = new DOMMatrix(style.transform);
          return Math.hypot(matrix.e, matrix.f);
        })));
      }
      return frames;
    }, [trigger, target, type]);
    if (reduced) assert.ok(frames.every((n) => n === 0), key + " moved in reduced mode");
    else {
      assert.ok(Math.max(...frames) > 1 && frames.some((n) => n > 0 && n < Math.max(...frames)),
        key + " did not glide between positions: " + frames);
    }
    if (type === "marker" && !reduced) {
      // The glide begins exactly where the previous marker was painted, even when the marker is inset.
      const gap = await stage.evaluate(async (root, [trigger, target]) => {
        const painted = (item) => {
          const style = getComputedStyle(item, "::after");
          const matrix = style.transform === "none" ? new DOMMatrix() : new DOMMatrix(style.transform);
          const left = item.getBoundingClientRect().left + parseFloat(style.left) + matrix.e;
          return [left, parseFloat(style.width) * matrix.a];
        };
        const next = root.querySelector(trigger);
        const before = painted(next.parentElement.querySelector(target));
        if (next.role === "tab") next.focus();
        else next.click();
        for (let i = 0; i < 10; i++) {
          await new Promise(requestAnimationFrame);
          const glide = next.getAnimations({ subtree: true }).find((a) => a.effect.pseudoElement === "::after");
          if (!glide) continue;
          glide.pause();
          glide.currentTime = 0;
          const start = painted(next);
          glide.finish();
          return Math.max(...start.map((value, i) => Math.abs(value - before[i])));
        }
        return Infinity;
      }, [trigger, target]);
      assert.ok(gap < .5, key + " marker jumped " + gap + "px when the glide started");
    }
  }

  // The check draws itself in full motion and appears whole, with the fill, in reduced motion.
  await go("checkbox");
  const drawn = await stage.evaluate(async (root) => {
    // The sample above left its box checked: clear it, let it settle, then check it again.
    const box = root.querySelector('[data-slot="checkbox"][data-state="checked"]:enabled');
    box.click();
    await new Promise((resolve) => setTimeout(resolve, 400));
    box.click();
    const lengths = [];
    for (let i = 0; i < 8; i++) {
      // Read after every callback of the frame, which is what gets painted.
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
      const dash = box.querySelector("path").getAttribute("stroke-dasharray");
      lengths.push(dash ? parseFloat(dash) : 1);
    }
    return lengths;
  });
  if (reduced) assert.ok(drawn.every((length) => length === 1), "checkbox mark drew in reduced mode: " + drawn);
  else assert.ok(drawn.some((length) => length > 0 && length < 1), "checkbox mark did not draw: " + drawn);

  // The opening spring should travel through intermediate heights only in full motion.
  await go("morph-select");
  const heights = await stage.getByRole("combobox", { name: "Status" }).evaluate(async (button) => {
    const shape = button.parentElement.parentElement;
    const frames = [];
    button.click();
    for (let i = 0; i < 10; i++) {
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
      frames.push(shape.offsetHeight);
    }
    return frames;
  });
  assert.ok(heights.at(-1) > 100, "Morph Select opened");
  assert.equal(new Set(heights.slice(2)).size > 1, !reduced, "Morph Select height frames: " + heights);
  await page.keyboard.press("Escape");

  // MultiSelect: the menu, chips, clear button, checks and overflow count move in full motion and jump straight
  // to their final state when the theme or the OS asks for reduced motion.
  await go("multi-select");
  const changes = await stage.evaluate(async (root) => {
    const trigger = root.querySelector('button[aria-haspopup="listbox"]');
    const field = trigger.parentElement.parentElement;
    const settle = () => new Promise((resolve) => setTimeout(resolve, 500));
    // Everything that can move, keyed by element: transform, blur, opacity, size, position and stroke.
    const snapshot = () => new Map([...field.querySelectorAll("*")].map((node) => {
      const style = getComputedStyle(node);
      const box = node.getBoundingClientRect();
      return [node, [style.transform, style.filter, style.opacity, node.getAttribute("stroke-dasharray"),
        Math.round(box.left * 10), Math.round(box.top * 10), Math.round(box.width * 10), Math.round(box.height * 10)].join(" ")];
    }));
    // Count the frames after the first that still differ, ignoring elements that arrive or leave.
    const watch = async (act) => {
      act();
      let previous;
      let changed = 0;
      for (let i = 0; i < 12; i++) {
        await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
        const frame = snapshot();
        if (previous) for (const [node, value] of frame) if (previous.has(node) && previous.get(node) !== value) { changed++; break; }
        previous = frame;
      }
      await settle();
      return changed;
    };
    root.querySelector('[aria-label="Clear selections"]')?.click();
    await settle();
    const option = (i) => field.querySelectorAll('[role="option"]:not(:disabled)')[i];
    const steps = {};
    steps.open = await watch(() => trigger.click());
    steps.pick = await watch(() => option(0).click());
    option(1).click();
    await settle();
    steps.overflow = await watch(() => option(2).click());
    steps.count = await watch(() => option(3).click());
    steps.close = await watch(() => trigger.click());
    return steps;
  });
  for (const [step, count] of Object.entries(changes)) {
    if (reduced) assert.equal(count, 0, "multi-select " + step + " moved in reduced mode");
    else assert.ok(count > 0, "multi-select " + step + " did not animate");
  }

  // Press feedback still works on page buttons that layout animation has moved.
  await go("pagination");
  await stage.getByRole("button", { name: "Page 5", exact: true }).first().click();
  const moved = stage.getByRole("button", { name: "Page 4", exact: true }).first();
  await page.waitForFunction(() => [...document.querySelectorAll('#preview [aria-label^="Page "]')]
    .every((button) => ["", "none"].includes(button.style.transform)));
  // On a phone the number strip scrolls; clicking Page 5 may have left Page 4 outside it.
  await moved.scrollIntoViewIfNeeded();
  const box = await moved.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForFunction(() => document.querySelector('#preview [aria-label="Page 4"]').matches(":active"));
  await page.waitForTimeout(150);
  const pressed = (await moved.boundingBox()).width / box.width;
  await page.mouse.move(0, 0);
  await page.mouse.up();
  assert.ok(reduced ? pressed === 1 : pressed < .99, "page button pressed to " + pressed + " of its width");

  // A narrow screen makes collision handling shift the panel away from the trigger's edge.
  const size = page.viewportSize();
  for (const width of reduced ? [size.width] : [size.width, 320])
  for (const [key, name] of [["date-picker", "Review date"], ["date-range-picker", /^Report period:/]]) {
    for (const dir of ["ltr", "rtl"]) {
      await page.setViewportSize({ width, height: width === size.width ? size.height : 720 });
      await go(key);
      await page.evaluate((dir) => document.documentElement.setAttribute("dir", dir), dir);
      const trigger = stage.getByRole("button", { name }).first();
      const opening = await trigger.evaluate(async (button, [reduced, narrow]) => {
        // A narrow trigger in the middle of a narrow screen fits neither alignment, so the panel is shifted.
        if (narrow) Object.assign(button.style, { width: "40%", marginInline: "auto" });
        button.scrollIntoView({ block: "center" });
        button.click();
        let panel;
        // The popup stays in its starting style, unseen, until it has been positioned.
        for (let i = 0; i < 20 && !(panel && !panel.hasAttribute("data-starting-style")); i++) {
          await new Promise(requestAnimationFrame);
          panel = document.querySelector('[data-slot="date-popup"]');
        }
        if (!panel) return "no popup";
        const style = getComputedStyle(panel);
        if (reduced) {
          const still = style.opacity === "1" && style.translate === "none" && !panel.getAnimations().length;
          return still ? "still" : "moved";
        }
        // Freeze the first frame: the panel must show exactly the trigger's footprint.
        for (const effect of panel.getAnimations()) {
          effect.pause();
          effect.currentTime = 0;
        }
        // Where the panel is narrower than the trigger, the footprint stops at the panel's edge.
        const a = button.getBoundingClientRect();
        const p = panel.getBoundingClientRect();
        const t = { left: Math.max(a.left, p.left), right: Math.min(a.right, p.right),
          top: Math.max(a.top, p.top), bottom: Math.min(a.bottom, p.bottom) };
        const x = (t.left + t.right) / 2;
        const y = (t.top + t.bottom) / 2;
        const probes = {
          inside: [[t.left + 3, y], [t.right - 3, y], [x, t.top + 3], [x, t.bottom - 3]],
          outside: [[t.left - 3, y], [t.right + 3, y], [x, t.top - 3], [x, t.bottom + 3]],
        };
        const hits = (points) => points.map((point) => panel.contains(document.elementFromPoint(...point)));
        const inside = hits(probes.inside);
        const outside = hits(probes.outside);
        for (const effect of panel.getAnimations()) effect.finish();
        return inside.every(Boolean) && !outside.some(Boolean) ? "unfolds"
          : JSON.stringify({ inside, outside, side: panel.dataset.side, align: panel.dataset.align });
      }, [reduced, width !== size.width]);
      assert.equal(opening, reduced ? "still" : "unfolds", key + " " + dir + " popup opening at " + width + "px");
      const popup = page.locator('[data-slot="date-popup"]');
      if (dir === "ltr" && width === size.width) {
        // At rest the reveal clip must paint exactly like no clip at all.
        // Freeze the page, since anything animating behind the rounded corners would show through.
        const resting = await popup.screenshot({ animations: "disabled" });
        await popup.evaluate((panel) => { panel.style.clipPath = "none"; });
        const unclipped = await popup.screenshot({ animations: "disabled" });
        await popup.evaluate((panel) => panel.style.removeProperty("clip-path"));
        assert.ok(resting.equals(unclipped), key + " popup at rest differs from the unclipped panel");
      }
      await page.keyboard.press("Escape");
      await popup.waitFor({ state: "detached" });
      await page.evaluate(() => document.documentElement.removeAttribute("dir"));
    }
  }
  await page.setViewportSize(size);
  console.log("ok    selection, calendar, pagination, sorting, checkbox, morph-select, multi-select, press and date popup frames ("
    + (reduced ? "reduced" : "full") + " motion)");
}
