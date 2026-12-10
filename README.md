# pui

pui is a private library of React 19 components for use in my own apps. It is never published, and `"private": true` in `package.json` makes `npm publish` refuse it.

## Build

```sh
bun install
bun run build
```

`bun run build` writes `dist/<name>.js`, its CSS file, and `dist/<name>.d.ts` for every component, plus `dist/base.css`. Code that several entries share goes in `dist/chunks/`, and the Arc tokens they share go in `dist/arc-foundation.css`.

`bun run verify:package` packs pui, installs the tarball into a throwaway React app, and checks that every entry typechecks, builds, and brings its CSS into the app's bundle.

## Install in an app

The app needs `react` and `react-dom` 19.

### From GitHub

pui lives in the private repo `ajipurn/pui`. Each release is a tag such as `v0.1.0`, whose commit holds the built `dist`. Install a release over SSH:

```sh
bun add "pui@git+ssh://git@github.com/ajipurn/pui.git#v0.1.0"
```

The machine needs an SSH key that can read the repo (`ssh -T git@github.com` should greet you). An `https://` or `github:` URL does not work for a private repo, because Bun fetches those through GitHub's tarball API without credentials and gets a 404.

To update an app, install the new tag the same way.

### Release a version

1. Bump `version` in `package.json` and commit it.
2. Run `bun run release`.

The script builds pui, commits `dist` on top of `HEAD` without moving `main`, tags that commit `v<version>` and pushes the tag. It refuses to run with uncommitted changes or when the tag exists.

### From a local checkout

Build pui first.

- Run `npm pack` in pui. It builds and writes `pui-0.1.0.tgz`. Run `bun add <path-to-tgz>` in the app. The app gets only `dist`.
- Run `bun add <path-to-pui>` in the app. Bun copies the whole checkout into `node_modules` and installs pui's dev tools into the app as well.
- For live edits, run `bun link` in pui, then `bun link pui` in the app. The link points at the pui checkout, which has its own copy of React. In a Vite app, add `resolve: { dedupe: ["react", "react-dom"] }` to `vite.config.ts` so the app bundles one React.

## Import a component

Every component folder name is an import path. A folder counts when it holds `<folder>/<folder>.tsx`, and folders under `blocks/` and `screens/` count too:

```tsx
import { AgentTimeline } from "pui/agent-timeline";
import { AgentRun } from "pui/agent-run";
```

Each component loads its own CSS. To browse the components, run `bun run dev` in pui.

## Button and segmented control

`button` and `segmented-control` are the basic controls. Import them like any component:

```tsx
import { Button, IconButton } from "pui/button";
import { SegmentedControl } from "pui/segmented-control";
```

Both are Arc UI components, so they match [uiarc.dev](https://uiarc.dev) and read Arc's `--pui-*` tokens (see [Arc components](#arc-components)). Importing either one loads its CSS and those tokens, so you import nothing else. Existing components still carry their own copies of these controls.

### Button

`Button` is Arc UI's [Button](https://uiarc.dev/components/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"primary"` | Visual weight. Use one primary action per surface. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height 32, 40 or 44px, with matching padding and corner radius. |
| `loading` | `boolean` | `false` | Shows a spinner, sets `aria-busy`, and ignores clicks while the button keeps focus. |

Other props go to the `<button>`, including `ref`, `disabled`, `type` and `onClick`. When the children change, for example from Save to Saved, the old label fades out and the width springs to fit the new one.

`IconButton` takes the same props and is square at every size. It needs an `aria-label`.

```tsx
<Button variant="secondary" size="sm" loading={saving} onClick={save}>
  {saved ? "Saved" : "Save draft"}
</Button>
<IconButton variant="ghost" size="sm" aria-label="More options">
  <Ellipsis size={18} />
</IconButton>
```

The button inherits the surrounding `letter-spacing` and draws a keyboard focus outline from `--pui-focus-outline`, `--pui-focus-outline-width` and `--pui-focus-outline-offset`.

### Segmented control

`SegmentedControl` is Arc UI's [Segmented control](https://uiarc.dev/components/segmented-control): a row of segments with one pill that slides to the selected one. It is controlled, and it is both the default and a named export.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value: string; label: string; accessory?: ReactNode }[]` | required | Segments in order. An accessory, such as a badge, renders after the label. |
| `value` | `string` | required | Selected value. |
| `onValueChange` | `(value: string) => void` | required | Called with the chosen value, from a click or the arrow, Home and End keys. |
| `label` | `string` | – | `aria-label` of the group. |
| `onOptionIntent` | `(value: string) => void` | – | Called when the pointer or focus reaches a segment before it is chosen, to start loading what it shows. |
| `fullWidth` | `boolean` | `false` | Fills the container and splits it equally between the segments. |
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
/>
```

Only the selected segment is a tab stop, and the arrow keys wrap at the ends. When the segments do not fit, the row scrolls sideways and fades the edge that has more to see. Like `Button`, the segments inherit the surrounding `letter-spacing` and draw a keyboard focus outline from the `--pui-focus-outline*` tokens.

## Arc components

A component whose files start with a `From Arc UI` comment comes from Arc UI, as listed in `THIRD_PARTY_NOTICES.md`; the comment's second line names what pui changed. Some are built on Radix, so installing pui also installs `@radix-ui/react-select` (`select`), `@radix-ui/react-dropdown-menu` (`dropdown-menu`, `swipe-actions`), `@radix-ui/react-checkbox` (`checkbox`) and `@radix-ui/react-switch` (`switch`).

Components that render links, such as `breadcrumb`, draw a plain `<a>` by default. To use your router's link instead, wrap the app in `ArcProvider` from `pui/arc-provider`:

```tsx
import { ArcProvider } from "pui/arc-provider";
import { Link } from "your-router";

<ArcProvider link={Link}>{app}</ArcProvider>
``` Each one loads Arc's `--pui-*` tokens from `lib/arc-foundation.css`. The tokens sit in `:where(:root)` rules, which have zero specificity, so any `:root` rule in the app wins over them:

```css
:root {
  --pui-accent: oklch(0.5 0.2 260);
  --pui-radius-control: 10px;
}
```

The Arc colours do not use `light-dark()`. Their dark values apply with the `dark` class or `data-theme="dark"` on `<html>`, or with a dark system setting when `<html>` does not pin light. A plain `:root` override therefore sets the value for both themes.

## Base styles

`pui/base.css` is optional. It sets `color-scheme: light dark`, the Inter font stack, and `box-sizing: border-box` on every element. Import it once in the app's entry file:

```tsx
import "pui/base.css";
```

## Theming

With `pui/base.css`, components follow the system light or dark setting. To pin a theme, put the `dark` or `light` class, or `data-theme="dark"` or `data-theme="light"`, on `<html>`.

Some components follow only the inherited `color-scheme`. If you pin the theme on an element below `<html>`, also set `color-scheme` on that element. Without `pui/base.css`, set `color-scheme: light dark` on the page yourself.

## Fonts

Components use Geist and Inter. pui does not load fonts, so load them in the app. For example:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Inter:wght@100..900&display=swap" />
```

## Scripts

- `bun run dev` starts the gallery.
- `bun run build` builds the library into `dist/`.
- `bun run build:site` builds the gallery into `dist-site/`.
- `bun run typecheck` typechecks the source and the Vite configs.
- `bun run verify:package` checks the packed package from a consumer app.
- `bun run release` tags and pushes a release that apps install from GitHub.
