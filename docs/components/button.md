# button (v0.3.0)

Import: `@/components/pui/button/button`.

## Changed
| Prop / export | Type | Default | Note |
| --- | --- | --- | --- |
| `ButtonSize` | `"xs" \| "sm" \| "md" \| "lg"` | | `xs` is new. |
| `size` on `Button`, `IconButton` | `ButtonSize` | `"md"` | `xs` reads `--pui-control-height-xs` (24px): 12px type, 8px inline padding, 4px gaps, radius `--pui-radius-xs` (7px), a 12px loader, and a 44px tap target on touch screens. `IconButton size="xs"` is a 24px square. |

## New exports
`buttonClass(options?)` returns the Button's class list as a string, for anything that should look like a Button.

| Option | Type | Default |
| --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"primary"` |
| `size` | `ButtonSize` | `"md"` |
| `icon` | `boolean` (square) | `false` |
| `className` | `string` | |

It gives the look and the colour press feedback (`:active`). It does not give the press scale, the loading state or the label morph; those need `Button` or `ButtonLink`.

`ButtonLink` renders the link component from the nearest `PuiProvider` (a plain `<a>` without one) with the Button's look and the same press scale (0.97, 0.96 for icon squares, 0.985 for wide; none under reduced motion).

| Prop | Type | Default |
| --- | --- | --- |
| `href` | `string` (required) | |
| `variant` | `ButtonVariant` | `"primary"` |
| `size` | `ButtonSize` | `"md"` |
| `icon` | `boolean`: square, give it an `aria-label` | `false` |
| `ref`, `onPointerDown`, any anchor attribute | from `PuiLinkProps` | |

## Usage
```tsx
<PuiProvider link={RouterLink}>
  <ButtonLink href="/agents" variant="secondary">Back to agents</ButtonLink>
  <ButtonLink href="/settings" variant="ghost" size="sm" icon aria-label="Settings"><Gear /></ButtonLink>
</PuiProvider>
<a href={`${url}?download=true`} download className={buttonClass({ variant: "ghost", size: "sm" })}>Download</a>
```

## Added in v0.4.0
| Prop / export | Type | Default | Note |
| --- | --- | --- | --- |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | pui. Was the browser default (`submit`), so a Button inside a `<form>` submitted it. Pass `type="submit"` for the form's submit button. |
| `ButtonVariant` | adds `"ghost-danger"` | | pui. A ghost button in the danger colour: transparent at rest, a danger tint on hover (9%) and press (12%), a faded danger label when disabled. For destructive actions in toolbars and menu rows. `buttonClass` and `ButtonLink` take it too. |

```tsx
<form onSubmit={save}>
  <Button variant="ghost" onClick={cancel}>Cancel</Button>
  <Button type="submit">Save</Button>
</form>
<Button variant="ghost-danger" size="sm" onClick={() => onDelete(selected)}><Trash /> Delete</Button>
```

Breaking change from v0.3.0: a `Button` inside a form without `type` no longer submits it. Add `type="submit"` where it should.

## For the template
- The template's `buttonClass({})` defaults to `secondary`; pui's defaults to `primary`, like `Button`. Pass `variant: "secondary"` where the old default was meant.
- `<Link to=… className={buttonClass(…)}>` becomes `<ButtonLink href=…>`, with a `PuiProvider link` that maps `href` to the router's `Link`. The provider link receives `ref`, `className`, `onPointerDown` and the anchor attributes and must pass them to the `<a>`.
- pui's sizes keep their own heights (xs 24, sm 32, md 40, lg 48 by default) and radii (`--pui-radius-xs` to `--pui-radius-lg`: 7, 10, 12, 14); the template's `:root` overrides set sm/md/lg and can set `--pui-control-height-xs` too.
- No `soft`, `danger-soft` or `block` variants: those are not in pui. For full width, pass `className` or `style={{ width: "100%" }}`.
