# UI SDK in PUI

PUI uses `@ui-sdk/core` internally. There is no extra provider, stylesheet or setup step. The package and the registry items pin the SDK to `0.1.0-beta.25`. Run the interaction and consumer tests below before updating it.

## Which behavior belongs where?

| Behavior | Shared implementation | Where to look |
| --- | --- | --- |
| Large lists | [Virtual rows](../src/components/pui/lib/use-virtual-rows.ts) and [option layout](../src/components/pui/lib/use-option-window.ts) | Combobox, Multi Select, Morph Select, Data Grid rows and select editors, App Sidebar commands |
| Escape, outside presses and focus return | [Dismissal layers](../src/components/pui/lib/use-dismiss-layer.ts) | Agent Status, AI Workflow, Color Picker, Data Grid, Gooey Menu, Knowledge Base, Metrics Dashboard, Morph Select, Multi Select, Prompt Studio, Resource Sidebar, Rich Text Editor and User Menu. Swipe Actions binds the open row directly. |
| Shortcuts, direction and focus | [Keyboard helpers](../src/components/pui/lib/keyboard.ts) | Segmented Control, Chip Group, Toggle Group, Liquid Tab Bar, sliders, charts, tab strips and sidebar shortcuts |
| Prefix search | [Typeahead](../src/components/pui/lib/use-typeahead.ts) | Data Grid menus, Gooey Menu, Morph Select, Sortable Data Table and User Menu |
| Text entry | SDK composition detection and mobile keyboard hints | Search, tags, editable fields, numeric inputs and forms. Enter and Escape used by an input method stay with the composition. |
| Edit history | [Snapshot history](../src/components/pui/lib/edit-history.ts) | Data Grid, Rich Text Editor and Prompt Studio. Signature Pad stores strokes directly in an SDK undo stack. |
| Drag and hold | [Drag binding](../src/components/pui/lib/use-drag.ts) and [Hold to Confirm](../src/components/pui/hold-to-confirm/hold-to-confirm.tsx) | Drawer, resizing, sidebar reordering, color pads, Lens Range, clip scrubbing, retrieval settings and budget adjustments |

### Rendering and focus

Menus with up to 60 layout rows render directly. Above that, each window includes five rows of overscan on either side and retains the keyboard target. A header uses a layout row in a grouped menu. It never counts as a selectable command. The input keeps focus and references a mounted option through `aria-activedescendant`. Filtering still operates on the full dataset.

The grid has a separate window for its data rows. It keeps the editing cell mounted even when it scrolls offscreen. A distant active row does not increase the range requested from the data source. See [Data Grid](components/data-grid.md) and [Combobox](components/combobox.md).

### Motion and interaction boundaries

Motion, CSS and PUI's spring engines still render transitions. The drag binding batches pointer moves per animation frame and releases listeners on completion or unmount. Controls that use raw pointer samples for velocity or drawing keep their own gesture logic. The hold button uses the SDK to track the press and cancellation. Its animated fill decides when to confirm, so pressing again during the rewind can resume the fill.

Native inputs and existing Radix or Base UI primitives keep their focus, form, modal and menu behavior. Adding a second handler to the same interaction can close two layers on a single Escape or interfere with focus return. Static content and decorative effects do not need an SDK binding.

## Verification

- `bun run check:ui --catalog` exercises the gallery in Chromium. [Interaction tests](../scripts/check-sdk.mjs) cover IME keys, RTL navigation, prefix search, cancellation, long lists and undo/redo. [Windowing tests](../scripts/check-virtualization.mjs) cover filtering, disabled options and offscreen focus.
- `bun run build:site` checks TypeScript and builds the gallery.
- `bun run verify:registry` installs every registry item into a temporary React app with the shadcn CLI, then typechecks and builds it.
- `bun run verify:package` packs the library, installs it into a temporary React app and verifies every public entry.
