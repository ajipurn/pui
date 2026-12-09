# pui

pui is a private library of React 19 components for use in my own apps. It is never published, and `"private": true` in `package.json` makes `npm publish` refuse it.

## Build

```sh
bun install
bun run build
```

`bun run build` writes `dist/<name>.js`, its CSS file, and `dist/<name>.d.ts` for every component, plus `dist/base.css`.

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
