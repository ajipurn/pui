# PUI themes

The studio at `/#theme` previews the running checkout. A theme is optional. Each component imports its own styles, and you can install the `base` item separately for the page reset.

```tsx
import { PuiTheme, type PuiThemeOptions } from "@/components/pui/theme/theme";
import { PuiProvider } from "@/components/pui/pui-provider/pui-provider";
import { Button } from "@/components/pui/button/button";

const workspace = {
  appearance: "system",
  scale: 1,
  accent: "graphite",
  radius: "medium",
  density: "default",
  motion: "system",
} satisfies PuiThemeOptions;

export function Workspace() {
  return (
    <PuiProvider theme={workspace}>
      <Button>Create</Button>
      <PuiTheme density="compact" tokens={{ "--pui-button-radius": "6px" }}>
        <Button>Save view</Button>
      </PuiTheme>
    </PuiProvider>
  );
}
```

## Options

| Option | Values | Effect |
| --- | --- | --- |
| `appearance` | `system`, `light`, `dark` | Sets the scope's CSS color scheme. Omit it to inherit the host's scheme. |
| `accent` | `graphite`, `iris`, `blue`, `jade`, `amber`, `rose` | Sets action, selection and focus colors. Graphite is the default with or without a theme provider. It uses the neutral ink, `oklch(25.5% .008 264)` in light mode and `oklch(93% .004 264)` in dark mode. |
| `scale` | Number, default 1 | Clamps to 0.8–1.2. Multiplies tokenized type, spacing and dimensions. |
| `density` | `compact`, `default`, `comfortable` | Adjusts control height, field spacing, vertical stacks and panel padding before scaling. |
| `radius` | `none`, `small`, `medium`, `large`, `full` | Controls use 0, 4, 8, 12px or a pill at md. Menus, panels and surfaces keep finite corners even with full controls. |
| `motion` | `system`, `reduced` | Reduces movement within the scope. An OS preference for reduced motion takes priority. |
| `tokens` | `PuiTokens` | Overrides named `--pui-*` variables in this scope, nested scopes and supported portals. |

`PuiTheme` renders a div and accepts normal div props. `PuiProvider` renders this scope only when given a theme. Use the provider's `link` and `image` props for application adapters. The library has no dependency on application routes, data, fonts or storage.

### Typography

At scale 1 with a 16px root, use these defaults. Type scales independently of density. The line-height tokens carry no unit so wrapped lines follow the local font size. `--pui-leading-tight` is `normal`, the font's own line box, which keeps a label in the middle of its control. Don't use it in `calc()`.

| Role | Size | Weight | Line height |
| --- | --- | ---: | --- |
| Caption | `--pui-text-xs` (12px) | 400 | `--pui-leading-compact` (1.4) |
| Field label and hint | `--pui-text-sm` (13px) | 500 and 400 | `--pui-leading-body` (1.5) |
| Single-line control, xs to lg | xs, sm, base, lg (12, 13, 14, 16px) | 400 for values, 600 for buttons | `--pui-leading-tight` (`normal`) |
| Body copy | `--pui-text-base` (14px) | 400 | `--pui-leading-body` (1.5) |
| Panel title | `--pui-text-md` (15px) | 600 | `--pui-leading-tight` (`normal`) |

Use `--pui-leading-prose` (1.6) for longer passages and `--pui-leading-display` (1.15) for large display text. Keep fixed line boxes only when they match animation or chart geometry.

### Icons

Use `--pui-icon-xs`, `-sm`, `-md` and `-lg` for control icons. At scale 1 with a 16px root they measure 14, 15, 16 and 18px. The `-xl` step (20px) is for larger standalone icons. Density changes the target area independently.

Center line icons in their slot. Buttons size direct Tabler and PUI line icons automatically. Input adornments keep the field’s icon size even when the clear button has a smaller hit area. For 24-unit line icons, `--pui-icon-stroke` defaults to 2 in SVG coordinates. Preserve the original geometry for brand marks, filled artwork, charts and animated indicators.

### Geometry

At the default scale and a 16px root, the base spacing unit is 4px. Horizontal controls share a common size ramp.

| Size | Compact | Default | Comfortable | Default radius |
| --- | ---: | ---: | ---: | ---: |
| xs | 24 | 24 | 28 | 4 |
| sm | 28 | 32 | 36 | 6 |
| md | 36 | 40 | 44 | 8 |
| lg | 44 | 48 | 52 | 10 |

Small controls have a 1.5rem floor. On narrow screens, Input keeps text at least 16px. Scale changes token values without modifying the document font size or applying a CSS transform. Check touch spacing when combining compact controls.

At scale 1 and a 16px root, the following spacing values are in pixels. Use the same panel inset for the header, body and footer. Narrow layouts can cap it to preserve room for content.

| Spacing token | Compact | Default | Comfortable |
| --- | ---: | ---: | ---: |
| `--pui-field-gap` between a label, control and help text | 4 | 6 | 8 |
| `--pui-stack-gap` between form rows | 12 | 16 | 20 |
| `--pui-panel-padding` inside a panel | 16 | 20 | 24 |

Menu rows use the small control height as a minimum. Their 8px horizontal padding and 8px icon gap scale with the theme and stay constant across densities. The same 8px gap separates checkboxes and switches from their labels.

At scale 1, the radius presets use these corner sizes in pixels.

| Preset | Control (md) | Content | Menu | Panel | Surface |
| --- | ---: | ---: | ---: | ---: | ---: |
| none | 0 | 0 | 0 | 0 | 0 |
| small | 4 | 4 | 8 | 10 | 14 |
| medium | 8 | 8 | 12 | 14 | 18 |
| large | 12 | 12 | 16 | 18 | 22 |
| full | Pill | 12 | 16 | 18 | 22 |

Use `--pui-radius-content` for code blocks and lists that can grow taller. Multiline fields cap their radius at half the single-line control height. Nested controls subtract the inset from the outer corner, down to zero. For example, a medium menu has a 12px corner and its items use 8px (`--pui-radius-menu-item`) at a 4px inset. Circles, switches and explicit pill variants keep their shape.

Modal surfaces share one backdrop, `--pui-scrim`; `--pui-dialog-scrim` still overrides it.

### Color, elevation and motion

Neutrals share one hue, `--pui-gray-hue` (264), and step in OKLCH lightness from `--pui-background` through `--pui-surface`, `--pui-surface-muted` and three border weights to `--pui-foreground`. Body text keeps at least 5.3:1 contrast on every surface in both schemes. Elevation has three steps: `--pui-shadow-resting` for cards, `--pui-shadow-raised` for lifted cards and `--pui-shadow-floating` for menus, popovers and dialogs. Dark mode adds a lit top edge to the raised and floating steps.

Durations: `--pui-duration-instant` (100ms, press and color feedback), `-fast` (150, hover), `-standard` (200), `-spring` (250, markers and thumbs), `-considered` (300, panels and page arrivals) and `-slow` (450, collapses and large moves). Easings: `--pui-ease-standard`, `-enter`, `-exit`, `-in-out`, `-spring` and the sampled spring `-smooth`.

Every duration multiplies by `--pui-motion-distance`, which is 0 under `motion="reduced"` or an OS preference for reduced motion. `bun run check:tokens` fails when a component stylesheet uses a raw duration, a private easing, an off-scale font size, a raw color or a layout-property transition without a `/* token-ok: <reason> */` note.

### Application and component overrides

The closest PuiTheme with an explicit appearance takes precedence over the page theme, including for table menus opened in a portal.

All foundation selectors have zero specificity. Use a plain `:root` rule for application defaults. For scoped overrides, use the typed `tokens` prop. Pair custom accent backgrounds with a foreground that has sufficient contrast in both schemes.

All presets use the accent for primary actions, focused fields, calendar selections and chart highlights. The detail color (`--pui-detail`) follows `--pui-accent` unless explicitly overridden. The theme derives the pale surface (`--pui-wash`), edge (`--pui-line`) and focus ring from the detail color, and the hovered fill of solid buttons, checkboxes and switches (`--pui-accent-hover`) from the accent.

```tsx
<PuiTheme tokens={{
  "--pui-accent": "#075b54",
  "--pui-accent-foreground": "white",
  "--pui-button-hover": "#064841",
  "--pui-field-border": "var(--pui-text-muted)",
}}>
  <Button>Save changes</Button>
</PuiTheme>
```

Use `className`, `rootClassName`, `contentClassName` where available and documented `data-slot` selectors for finer styling. Keep generated CSS module class names private. See the [foundation](../src/components/pui/lib/pui-foundation.css) for all variables.

### Portals

`usePuiTheme()` returns the nearest explicit settings. `usePuiPortalProps()` returns scope attributes and token styles for an element mounted elsewhere in the DOM. Merge any additional inline styles with the returned `style`. Arbitrary CSS classes on ancestors and layout styles on the wrapper stay local.

Select, Dialog, Drawer, DropdownMenu, Tooltip, Combobox, DatePicker, DateRangePicker and App Sidebar propagate PUI theme settings to their popup surfaces. Other entries may still use fixed dimensions, their own palettes or portal defaults. Components using the shared reduced-motion hook observe both the OS and the scope. Individual animations in older entries still need review.

## Migration inventory

There are 26 rebuilt entries across Theme Studio and the catalog. Their public import paths remain stable. Review custom CSS targeting descendants because the internal markup and visual states have changed.

| Preview | Controls |
| --- | --- |
| Project | [Button](components/button.md), [Input](components/input.md), [Select](components/select.md), [Checkbox](components/checkbox.md), [Switch](components/switch.md), [Dialog](components/dialog.md) |
| Workspace fields | [SearchField](components/search-field.md), [Textarea](components/textarea.md), [RadioGroup](components/radio-group.md), [FileDropzone](components/file-dropzone.md) |
| Workspace navigation and feedback | [Accordion and Disclosure](components/accordion.md), [Badge](components/badge.md), [Breadcrumb](components/breadcrumb.md), [Drawer](components/drawer.md), [DropdownMenu](components/dropdown-menu.md), [Progress](components/progress.md), [Tabs](components/tabs.md), [Tooltip](components/tooltip.md) |
| Preview switcher | [SegmentedControl](components/segmented-control.md) |
| Catalog fields | [PasswordField](components/password-field.md), [Calendar](components/calendar.md), [DatePicker](components/date-picker.md) |
| Usage filters | [Combobox](components/combobox.md), [DateRangePicker](components/date-range-picker.md) |
| Usage table | [Pagination](components/pagination.md), [SortableDataTable and DataTable](components/sortable-data-table.md) |

The workspace preview keeps filenames in React state and sends no files to a server. The Usage preview filters sample traffic by region and date, sorts the complete result, then paginates it.

![Usage preview with Graphite](../.github/assets/usage-light.png)

Reset restores the default theme settings while leaving the selected appearance in place.

- The provider now exports `PuiLink`, `PuiImage`, `PuiAnchor`, `PuiImg`, `usePuiLink`, `usePuiImage`, `PuiLinkComponent` and `PuiImageComponent`. Legacy `Arc*` aliases remain available in `pui-provider` for existing clients.
- Graphite is the default. Select `accent="iris"` to opt in to the purple preset. Existing applications may keep their root token overrides. Check spacing, typography, focus and radii before upgrading.
- The [third-party inventory](../THIRD_PARTY_NOTICES.md) still identifies 20 component directories and a shared presence helper with Arc UI source, plus Nav Sidebar, Resource Sidebar and CRM Company with Panelo UI source. App Sidebar uses PUI tokens now. Its composition and Table still reflect design references documented in the README. The inventory records marked source files. Review other gallery assets and design references separately before distribution.

## Verification

Run `bun run check:ui --catalog` to exercise the reference set and mount each preview in Chromium. Use `--screenshots` to refresh the light and dark README images after visual review. These are reference captures. The test asserts dimensions, interactions, focus, accessible states, theme inheritance and overflow. It runs axe-core on Theme Studio in both color schemes and checks the Workspace preview, the new component demos, the open Select list, Dialog and Drawer. Motion checks sample frames in the page: selection markers, month changes, pagination, sorting, the checkbox fill and check, and the MultiSelect menu, chips, clear button, checks and count must move in full motion and stay still when the theme or the OS asks for reduced motion. Date popups must start over their trigger in left-to-right and right-to-left layouts, including on a 320px screen where the panel is shifted, and paint at rest exactly as they would without the reveal clip. Browser-specific visual comparisons, screen readers and full accessibility conformance require separate verification.
