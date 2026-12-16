<div align="center">
  <img src=".github/assets/logo.svg" width="88" alt="" />
  <h1>pui</h1>
  <p>A themeable React 19 design system for application interfaces.</p>
  <p>
    <img src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white" alt="TypeScript 5.9" />
    <img src="https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white" alt="Vite 7" />
    <img src="https://img.shields.io/badge/motion-15-000000?logo=framer&logoColor=white" alt="motion 15" />
    <img src="https://img.shields.io/badge/Bun-1-000000?logo=bun&logoColor=white" alt="Bun" />
    <img src="https://img.shields.io/npm/v/pui" alt="npm version" />
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" />
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/gallery-dark.png" />
  <img src=".github/assets/gallery-light.png" alt="PUI Theme Studio with a live project form and adjustable design tokens" />
</picture>

PUI is an independent React design system. Components ship through `pui/<name>` with their own CSS. Applications supply routing, data and actions. The gallery includes a live Theme Studio and examples for every component, block and screen.

## Contents

- [Highlights](#highlights)
- [Quick start](#quick-start)
- [Installation](#installation)
- [Usage](#usage)
- [Theming](#theming)
- [Catalog](#catalog)
- [Core controls](#core-controls)
- [Component guides](#component-guides)
- [Development](#development)
- [Releasing](#releasing)
- [Credits and license](#credits-and-license)

## Highlights

- **One import path per component.** `import { Button } from "pui/button"` loads the button, its CSS, and the tokens it reads. No global stylesheet is required.
- **Motion with a reduced-motion path.** Components animate with [`motion`](https://motion.dev) and check `prefers-reduced-motion`.
- **Light and dark themes.** Components follow the system setting, or a `dark` or `light` class on `<html>`.
- **Tokens you can override.** Colours, radii, spacing, and timing are `--pui-*` custom properties with zero specificity, so a plain `:root` rule in your app wins.
- **Typed entries.** Every entry ships a `.d.ts` file next to its JavaScript.
- **A gallery for every entry.** `bun run dev` opens a page per component, block, and screen, with a preview, the source, and the import line.

## Quick start

1. Install pui from npm:

   ```sh
   bun add pui
   ```

2. Import the base styles once, in your app's entry file:

   ```tsx
   import "pui/base.css";
   ```

3. Load Inter and Geist, for example from Google Fonts in `index.html`:

   ```html
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Inter:wght@100..900&display=swap" />
   ```

4. Use a component:

   ```tsx
   import { SelectionToolbar } from "pui/selection-toolbar";

   export function ProjectsBar({ selected, onDelete, clear }: { selected: string[]; onDelete: () => void; clear: () => void }) {
     return (
       <SelectionToolbar
         count={selected.length}
         noun="project"
         onClear={clear}
         actions={[{ label: "Delete", onClick: onDelete, destructive: true }]}
       />
     );
   }
   ```

## Installation

The application supplies React 19, React DOM 19 and Motion 14 or 15 as peer dependencies. The package declares its own primitive, icon and scrollbar dependencies. Combobox, Select, DropdownMenu and MultiSelect draw their list scrollbars with OverlayScrollbars.

### From npm

```sh
bun add pui
```

To update an app, run `bun update pui`, or `bun add pui@<version>` for a specific release.

### From a GitHub release

Each release is also a tag such as `v0.5.5` in the private repo `ajipurn/pui`, whose commit holds the built `dist`. With an SSH key that can read the repo, install a tag over SSH:

```sh
bun add "pui@git+ssh://git@github.com/ajipurn/pui.git#v0.5.5"
```

An `https://` or `github:` URL does not work for a private repo, because Bun fetches those through GitHub's tarball API without credentials and gets a 404.

### From a local checkout

Build pui first, then pick one of these:

- **Tarball.** Run `npm pack` in pui. It builds and writes `pui-<version>.tgz`. Run `bun add <path-to-tgz>` in the app. The archive includes the compiled files and third-party notices.
- **Folder.** Run `bun add <path-to-pui>` in the app. Bun copies the whole checkout into `node_modules` and installs pui's dev tools into the app as well.
- **Link, for live edits.** Run `bun link` in pui, then `bun link pui` in the app. The link points at the pui checkout, which has its own copy of React. In a Vite app, add `resolve: { dedupe: ["react", "react-dom"] }` to `vite.config.ts` so the app bundles one React.

## Usage

### Import a component

Every component folder is an import path. A folder counts when it holds `<folder>/<folder>.tsx`, and folders under `blocks/` and `screens/` count too:

```tsx
import { AgentTimeline } from "pui/agent-timeline";
import { MetricExplorer } from "pui/metric-explorer";
```

Each entry loads its own CSS, so you import nothing else.

### Base styles

`pui/base.css` is optional. It sets `color-scheme: light dark`, the Geist font stack with an Inter fallback, and `box-sizing: border-box` on every element.

### Fonts

Components prefer Geist and fall back to Inter and system fonts. The gallery serves [Geist](public/licenses/geist.txt) locally. The library leaves font loading to the host app.

### Router links

Components that render links, such as `breadcrumb`, draw a plain `<a>` by default. To use your router's link instead, wrap the app in `PuiProvider` from `pui/pui-provider`:

```tsx
import { PuiProvider } from "pui/pui-provider";
import { Link } from "your-router";

<PuiProvider link={Link}>{app}</PuiProvider>;
```

## Theming

The default accent is **Graphite**. Primary actions use `#333333` in light mode and `#e5e5e5` in dark mode. Semantic colors still distinguish warnings, errors and success.

Open `/#theme` in the gallery. Choose Project, Workspace or Usage to try the same theme in three layouts. Reset restores Graphite. Changes apply to previews as you navigate the catalog in the same session. Copy the generated JSX into a local build of your app.

```tsx
import { PuiTheme } from "pui/theme";
import { Button } from "pui/button";

<PuiTheme appearance="system" accent="graphite" scale={1} radius="medium">
  <Button>Create project</Button>
  <PuiTheme density="compact" accent="jade">
    <Button variant="secondary">Save view</Button>
  </PuiTheme>
</PuiTheme>
```

Use `PuiProvider` with `theme={{ ... }}` to combine theming with router and image adapters. An adapter-only provider still renders no wrapper. The [theme guide](docs/theme.md) covers tokens, portal inheritance, migration and current coverage.

## Catalog

Every entry below has a page in the gallery and an import path named after its folder. Blocks compose complete sections, and screens compose pages. Sample data belongs in the gallery.

<!-- catalog:start -->
<!-- Generated by `bun run readme:catalog` from src/catalog.ts. Do not edit by hand. -->

### Foundations (1)

- [Theme studio](src/components/pui/theme)

### Components (75)

| Category | Included |
| --- | --- |
| Buttons | [Button](src/components/pui/button) · [Action swap](src/components/pui/action-swap) · [Celebrate button](src/components/pui/celebrate-button) · [Hold to confirm](src/components/pui/hold-to-confirm) · [Swipe actions](src/components/pui/swipe-actions) · [Arming switch](src/components/pui/arming-switch) · [Padlock toggle](src/components/pui/padlock-toggle) |
| Text fields | [Input](src/components/pui/input) · [Textarea](src/components/pui/textarea) · [Number field](src/components/pui/number-field) · [Password field](src/components/pui/password-field) · [Password strength](src/components/pui/password-strength) · [Search field](src/components/pui/search-field) · [Expanding search](src/components/pui/expanding-search) · [Tag input](src/components/pui/tag-input) · [Inline edit](src/components/pui/inline-edit) · [Rich text editor](src/components/pui/rich-text-editor) |
| Selects | [Select](src/components/pui/select) · [Multi-select](src/components/pui/multi-select) · [Morph select](src/components/pui/morph-select) · [Combobox](src/components/pui/combobox) |
| Toggles and choices | [Checkbox](src/components/pui/checkbox) · [Radio group](src/components/pui/radio-group) · [Switch](src/components/pui/switch) · [Segmented control](src/components/pui/segmented-control) · [Toggle group](src/components/pui/toggle-group) · [Chip group](src/components/pui/chip-group) · [Rating](src/components/pui/rating) |
| Sliders | [Lens range](src/components/pui/lens-range) · [Elastic slider](src/components/pui/elastic-slider) · [Ruler slider](src/components/pui/ruler-slider) |
| Pickers | [Calendar](src/components/pui/calendar) · [Date picker](src/components/pui/date-picker) · [Date range picker](src/components/pui/date-range-picker) · [Date reel](src/components/pui/date-reel) · [Color picker](src/components/pui/color-picker) |
| Inputs | [Signature pad](src/components/pui/signature-pad) · [File dropzone](src/components/pui/file-dropzone) |
| Menus and navigation | [Breadcrumb](src/components/pui/breadcrumb) · [Dropdown menu](src/components/pui/dropdown-menu) · [User menu](src/components/pui/user-menu) · [Gooey menu](src/components/pui/gooey-menu) · [Liquid tab bar](src/components/pui/liquid-tab-bar) · [Pagination](src/components/pui/pagination) · [Nav sidebar](src/components/pui/nav-sidebar) |
| Overlays | [Dialog](src/components/pui/dialog) · [Drawer](src/components/pui/drawer) · [Tooltip](src/components/pui/tooltip) |
| Disclosure | [Accordion](src/components/pui/accordion) · [Tabs](src/components/pui/tabs) |
| Feedback | [Progress](src/components/pui/progress) · [Badge](src/components/pui/badge) · [Undo toast](src/components/pui/undo-toast) · [Morph loader](src/components/pui/morph-loader) · [Dot matrix loader](src/components/pui/dot-matrix-loader) · [Skeleton morph](src/components/pui/skeleton-morph) |
| Data and charts | [Sunburst](src/components/pui/sunburst) · [Data grid](src/components/pui/data-grid) · [Sortable data table](src/components/pui/sortable-data-table) · [Table](src/components/pui/table) · [Stat card](src/components/pui/stat-card) |
| AI | [AI workflow](src/components/pui/ai-workflow) · [Agent status](src/components/pui/agent-status) · [Agent timeline](src/components/pui/agent-timeline) · [Generation stats](src/components/pui/generation-stats) · [Provider keys](src/components/pui/provider-keys) · [PII redaction](src/components/pui/pii-redaction) · [Observability trace](src/components/pui/observability-trace) |
| Characters and effects | [AI mascot](src/components/pui/ai-mascot) · [Ghost mascot](src/components/pui/ghost-mascot) · [Voice orb](src/components/pui/voice-orb) · [Sand text](src/components/pui/sand-text) · [Text morph](src/components/pui/text-morph) · [Black hole](src/components/pui/black-hole) · [Folder stack](src/components/pui/folder-stack) |

### Blocks (21)

| Category | Included |
| --- | --- |
| Analytics | [Metric explorer](src/components/pui/blocks/metric-explorer) · [Usage forecast](src/components/pui/blocks/usage-forecast) · [Call insights](src/components/pui/blocks/call-insights) · [Lead scoring](src/components/pui/blocks/lead-scoring) |
| AI and agents | [AI chat](src/components/pui/blocks/ai-chat) · [Model picker](src/components/pui/blocks/model-picker) · [Provider connection](src/components/pui/blocks/provider-connection) · [Prompt studio](src/components/pui/blocks/prompt-studio) · [Agent run](src/components/pui/blocks/agent-run) · [Agent tasks](src/components/pui/blocks/agent-tasks) · [Agent orchestrator](src/components/pui/blocks/agent-orchestrator) · [Knowledge base](src/components/pui/blocks/knowledge-base) · [Eval suite](src/components/pui/blocks/eval-suite) |
| Billing | [Billing overview](src/components/pui/blocks/billing-overview) · [Usage billing](src/components/pui/blocks/usage-billing) |
| Navigation | [Sidebar](src/components/pui/blocks/sidebar) · [App sidebar](src/components/pui/blocks/app-sidebar) · [Resource sidebar](src/components/pui/blocks/resource-sidebar) |
| Workspace | [Team members](src/components/pui/blocks/team-members) · [Import wizard](src/components/pui/blocks/import-wizard) · [Selection toolbar](src/components/pui/blocks/selection-toolbar) |

### Screens (2)

- [Metrics dashboard](src/components/pui/screens/metrics-dashboard)
- [CRM company](src/components/pui/screens/crm-company)

<!-- catalog:end -->

## Core controls

PUI has 26 rebuilt entries. Theme Studio combines 23 of them in three previews. Project covers forms, validation and confirmation. Workspace adds file search, navigation, menus and a drawer. Usage combines filters, sortable daily traffic and pagination. The [theme guide](docs/theme.md#migration-inventory) lists each component and its public API.

```tsx
import { Button, IconButton } from "pui/button";
import { SegmentedControl } from "pui/segmented-control";
```

### Button

Use `Button` for an action and `ButtonLink` for navigation.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger" \| "ghost-danger"` | `"primary"` | Visual weight. Use one primary action per surface. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | Height 24, 32, 40 or 48px, from `--pui-control-height-<size>`, with matching padding and corner radius (4.5, 6.75, 9 or 11.25px at the default radius, from `--pui-radius-<size>`). |
| `loading` | `boolean` | `false` | Shows a spinner, sets `aria-busy`, and ignores clicks while the button keeps focus. |

Other props go to the `<button>`, including `ref`, `disabled`, `type`, and `onClick`. Loading preserves the label width and focus.

`IconButton` takes the same props and is square at every size. It needs an `aria-label`. To give a router link the button's look, use `ButtonLink` (it renders the link from `PuiProvider`) or `buttonClass({ variant, size })`; see [docs/components/button.md](docs/components/button.md).

```tsx
<Button variant="secondary" size="sm" loading={saving} onClick={save}>
  {saved ? "Saved" : "Save draft"}
</Button>
<IconButton variant="ghost" size="sm" aria-label="More options">
  <Ellipsis size={18} />
</IconButton>
```

The button uses `--pui-tracking-body` and draws a keyboard focus outline from `--pui-focus-outline`, `--pui-focus-outline-width`, and `--pui-focus-outline-offset`.

### Segmented control

`SegmentedControl` displays a row of buttons with a highlighted selection. It is controlled, and it is both the default and a named export.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value: string; label: string; accessory?: ReactNode; disabled?: boolean }[]` | required | Segments in order. An accessory, such as a badge, renders after the label. |
| `value` | `string` | required | Selected value. |
| `onValueChange` | `(value: string) => void` | required | Called with the chosen value, from a click or the arrow, Home, and End keys. |
| `label` | `string` | – | `aria-label` of the group. |
| `onOptionIntent` | `(value: string) => void` | – | Called when the pointer or focus reaches a segment before it is chosen, to start loading what it shows. |
| `fullWidth` | `boolean` | `false` | Fills the container and splits it equally between the segments. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | The control's height, from `--pui-control-height-<size>`. |
| `className` | `string` | – | Extra class on the root. |

```tsx
const [view, setView] = useState("review");

<SegmentedControl
  label="Project view"
  value={view}
  onValueChange={setView}
  options={[
    { value: "review", label: "Review" },
    { value: "activity", label: "Activity" },
    { value: "files", label: "Files" },
  ]}
/>;
```

Only the selected segment is a tab stop, and the arrow keys wrap at the ends. When the segments do not fit, the row scrolls sideways to reveal the focused selection. The segments inherit the surrounding `letter-spacing` and draw a keyboard focus outline from the `--pui-focus-outline*` tokens.

## Component guides

PUI uses its own visual specifications and example workflows. Each guide describes the public contract that applications can rely on. See the [migration inventory](docs/theme.md#migration-inventory) for the scope of the redesign.

| Component | Features |
| --- | --- |
| [Button](docs/components/button.md) | `size="xs"`; `ButtonLink` and `buttonClass()` for router links |
| [Segmented control](docs/components/segmented-control.md) | Typed choices, disabled options and arrow keys |
| [Radio group](docs/components/radio-group.md) | Native fieldset, form submission and option descriptions |
| [Badge](docs/components/badge.md), [Breadcrumb](docs/components/breadcrumb.md) | Status labels and router-aware paths |
| [Checkbox](docs/components/checkbox.md) | `indeterminate`; `onCheckedChange(checked: boolean)`; ReactNode `label` and `description` |
| [Input](docs/components/input.md), [Textarea](docs/components/textarea.md), [Select](docs/components/select.md), [Search field](docs/components/search-field.md), [Password field](docs/components/password-field.md) | Sizes, accessible labels, descriptions and errors |
| [Number field](docs/components/number-field.md) | Steps, scrubbing, limits, `hideLabel` and an empty value (`allowEmpty`) for unset settings |
| [Select](docs/components/select.md) | a `description` line per option |
| [Morph Select](docs/components/morph-select.md) | Grouped options, typeahead, search and animated selection |
| [Multi Select](docs/components/multi-select.md) | Multiple selections, keyboard navigation and virtualized options |
| [Combobox](docs/components/combobox.md) | Keyword search, virtualized options, custom rows and form submission |
| [Calendar](docs/components/calendar.md), [Date picker](docs/components/date-picker.md), [Date range picker](docs/components/date-range-picker.md) | Keyboard navigation, local dates, bounds, localized labels and presets |
| [Pagination](docs/components/pagination.md) | Controlled navigation with a five-page window |
| [Dropdown menu](docs/components/dropdown-menu.md) | a custom `trigger`; `side` and `align` |
| [Dialog](docs/components/dialog.md) | `ConfirmDialog` (danger tone, pending state, promise-aware `onConfirm`); `footer` and `width` |
| [Drawer](docs/components/drawer.md) | `width` and header `actions` |
| [Progress](docs/components/progress.md) | indeterminate (`value={null}`); `valueLabel` |
| [Accordion](docs/components/accordion.md) | `Disclosure`, one collapsible section with a ReactNode title |
| [File dropzone](docs/components/file-dropzone.md) | a simple `onFiles` mode that can wrap content; `FileButton` |
| [Data Grid](docs/components/data-grid.md) | Virtualized rows, keyboard editing and remote data |
| [Sortable data table](docs/components/sortable-data-table.md) | `DataTable`: a grid with row actions, server or browser sorting, skeleton rows, an empty slot, and range selection |
| [Generation stats](docs/components/generation-stats.md) | `model.provider` is optional |
| [Tooltip](docs/components/tooltip.md), [Tabs](docs/components/tabs.md) | keyboard focus and motion |

`motion` is a peer dependency (`^14 || ^15`), so an app shares its own copy with pui.

## Development

The [UI SDK integration guide](docs/ui-sdk.md) explains which components share keyboard, popup, drag, history and virtualization behavior, and how to test them.

```sh
bun install
bun run dev
```

`bun run dev` serves the gallery at http://localhost:5173. The gallery groups the entries the same way as the [catalog](#catalog), and each page shows a live preview, the source, and the import line.

### Scripts

| Script | What it does |
| --- | --- |
| `bun run dev` | Starts the gallery. |
| `bun run build` | Builds the library into `dist/`. |
| `bun run build:site` | Builds the gallery into `dist-site/`. |
| `bun run typecheck` | Typechecks the source and the Vite configs. |
| `bun run check:reusable` | Checks for demo imports, sample files and private copies of components. |
| `bun run check:ui` | Checks the core controls and Theme Studio in Chromium. Install the browser once with `bunx playwright-core install chromium`. Add `--catalog` for all previews and `--screenshots` to refresh the README images. |
| `bun run verify:package` | Packs pui, installs the tarball into a throwaway React app, and checks that every entry typechecks, builds, and brings its CSS into the app's bundle. |
| `bun run readme:catalog` | Rewrites the [catalog](#catalog) in this README from the gallery's lists. Add `-- --check` to only report whether it is out of date. |
| `bun run release` | Tags and pushes a release that apps install from GitHub. |

### Build output

`bun run build` writes `dist/<name>.js`, its CSS file, and `dist/<name>.d.ts` for every entry, plus `dist/base.css`. Code that several entries share goes in `dist/chunks/`, and the tokens they share go in `dist/pui-foundation.css`.

### Project structure

```text
pui/
├── src/
│   ├── components/pui/
│   │   ├── <component>/      one folder per component, entry file <component>.tsx
│   │   ├── blocks/<block>/   composed sections with application data
│   │   ├── screens/<screen>/ full pages
│   │   └── lib/              shared tokens, motion presets, and providers
│   ├── demos/                one gallery demo per entry, <name>-demo.tsx
│   ├── app.tsx               gallery shell and navigation state
│   ├── catalog.ts            demo registry and categories
│   ├── doc-page.tsx          previews, examples and code
│   ├── reference.ts          usage notes and compound imports
│   └── base.css              optional base styles, shipped as pui/base.css
├── scripts/                  release, package check, and README catalog
├── vite.config.ts            gallery build
├── vite.lib.config.ts        library build, one entry per component folder
└── THIRD_PARTY_NOTICES.md    licences for code that pui copies
```

### Add a component

1. Create `src/components/pui/<name>/<name>.tsx`, with styles in `<name>.module.css`. Put a block under `blocks/` and a screen under `screens/`.
2. Add a demo at `src/demos/<name>-demo.tsx`.
3. Register the demo in `DEMOS` in `src/catalog.ts`, and file it under a category in `CATEGORIES`. An entry with no category shows up under **More**. Add its summary in `src/reference.ts` and list the named imports there if they differ from the PascalCase module name.
4. Run `bun run readme:catalog` to update this README.

## Releasing

1. Log in to npm once with `npm login`.
2. Bump `version` in `package.json` and commit it.
3. Run `bun run release`.

The script builds pui, commits `dist` on top of `HEAD` without moving `main`, tags that commit `v<version>`, publishes the build to npm, and pushes the tag. It refuses to run with uncommitted changes, when the tag exists, when you are not logged in to npm, or when npm already has the version. If `npm publish` fails, it deletes the local tag and pushes nothing.

## Credits and license

PUI is released under the [MIT License](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for retained code and historical credits.

- Files that start with a `From Arc UI` comment come from [Arc UI](https://uiarc.dev) under the MIT License. [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) lists every such path and ships with the package.
- Some components are built on [Radix](https://www.radix-ui.com): `@radix-ui/react-select` (`select`), `@radix-ui/react-dropdown-menu` (`dropdown-menu`, `swipe-actions`), `@radix-ui/react-checkbox` (`checkbox`), `@radix-ui/react-switch` (`switch`), `@radix-ui/react-dialog` (`dialog`, `drawer`), `@radix-ui/react-tooltip` (`tooltip`), `@radix-ui/react-tabs` (`tabs`), and `@radix-ui/react-accordion` (`accordion`).
- Files that start with a `From Panelo UI` comment come from [Panelo UI](https://www.paneloui.com) under the MIT License (`resource-sidebar`, `nav-sidebar`, `crm-company`, and associated demos). `app-sidebar` is a clean-room rebuild of a Panelo Pro design, made from the public previews. `table` takes its features and toolbar layout from a Panelo Pro design the same way, and draws them with pui's own components and tokens.
- `table`, `app-sidebar`, `resource-sidebar`, `nav-sidebar`, and `crm-company` are built on [Base UI](https://base-ui.com) (`@base-ui/react`); `resource-sidebar` and `crm-company` draw [Keyline](https://keylineicons.com) icons (`@keyline-icons/react`).
- Icons come from [Tabler Icons](https://tabler.io/icons), and animation runs on [Motion](https://motion.dev).
