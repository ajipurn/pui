# Dialog (`pui/dialog`)

Vendored from Arc UI's free `dialog` registry item. Arc's rendering and motion are unchanged. pui adds `aria-modal`, focus return for dialogs opened from state, `width` and `footer` on `DialogContent`, and `ConfirmDialog`.

## Exports

`Dialog`, `DialogTrigger`, `DialogClose`, `DialogContent`, `DialogContentProps`, `ConfirmDialog`, `ConfirmDialogProps`.

## `Dialog` (root)

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` | `boolean` | – | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called on every open and close (Escape, close button, outside click, `DialogClose`). |
| `modal` | `boolean` | `true` | Radix root prop. Modal sets `aria-modal="true"` on the panel. |

## `DialogContent`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | required | Rendered as the dialog title; the panel is labelled by it. A new title crossfades in while open. |
| `description` | `string` | – | Rendered under the title; the panel is described by it. |
| `children` | `ReactNode` | – | The body. pui: optional; with none, no body is rendered. |
| `footer` | `ReactNode` | – | pui: actions under the body, right-aligned with an 8px gap. The header and footer stay put and the body scrolls between them. |
| `width` | `number \| string` | `440px` | pui: any CSS length; a number is px. Capped at the viewport minus a 24px gutter. |
| `...props` | Radix `Dialog.Content` props | – | `className`, `style`, `onEscapeKeyDown`, `onInteractOutside`, `onOpenAutoFocus`, `role`, and so on. |

## `ConfirmDialog` (pui)

An `alertdialog`. Focus starts on Cancel. Escape, Cancel and the close button dismiss it; a click outside does not. Nothing dismisses it while it is pending.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` / `defaultOpen` / `onOpenChange` | as `Dialog` | – / `false` / – | |
| `title` | `string` | required | |
| `description` | `string` | – | |
| `confirmLabel` | `string` | `"Confirm"` | |
| `cancelLabel` | `string` | `"Cancel"` | |
| `tone` | `"default" \| "danger"` | `"default"` | `danger` draws the confirm button as `Button variant="danger"`. |
| `pending` | `boolean` | `false` | Work tracked outside `onConfirm`. While true the confirm button spins, Cancel is disabled and the dialog cannot be dismissed. |
| `onConfirm` | `() => void \| PromiseLike<unknown>` | required | Return nothing and the dialog closes at once. Return a promise and it stays open and pending until the promise settles: it closes on fulfil, and on reject it stays open, no longer pending, for a retry or a cancel. |
| `children` | `ReactNode` | – | Rendered inside the root. Put a `DialogTrigger` here to skip managing `open`. |

## Usage

```tsx
import { Button } from "pui/button";
import { ConfirmDialog, Dialog, DialogContent } from "pui/dialog";

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent
    title="New agent"
    description="Its instructions become a published prompt."
    width="38rem"
    footer={<>
      <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
      <Button loading={create.isPending} disabled={!ready} onClick={submit}>Create agent</Button>
    </>}
  >
    <AgentFields />
  </DialogContent>
</Dialog>

<ConfirmDialog
  open={confirming}
  onOpenChange={setConfirming}
  title={`Delete ${p.name}?`}
  description="Code that runs prompts on it by name will fail."
  confirmLabel="Delete provider"
  tone="danger"
  onConfirm={() => remove.mutateAsync(p.id)}
/>
```

## For the template

- `Dialog` is now a root plus `DialogContent`, not one component. Move `title`, `description`, `footer` and `width` from the react-aria `Dialog` onto `DialogContent`; `open` and `onOpenChange` stay on `Dialog`.
- The default width is Arc's 440px, not the kit's 32rem. Pass `width="32rem"` where the old default mattered.
- `ConfirmDialog`: `destructive` becomes `tone="danger"`. Replace `onConfirm={() => m.mutate(x, { onSuccess: () => setOpen(false) })}` plus `pending={m.isPending}` with `onConfirm={() => m.mutateAsync(x)}`; the dialog shows pending, closes on success and stays open on error. Keep showing the error where you show mutation errors now (a toast), because the dialog has no error slot. A void `onConfirm` closes the dialog immediately.
- Footer buttons are pui `Button`s with `onClick` (not react-aria `onPress`). Close from a footer button with `onOpenChange(false)` or wrap it in `<DialogClose asChild>`.
- Focus: Radix traps focus, closes on Escape and locks page scroll. On close, focus returns to the `DialogTrigger`, or, for a dialog opened from state (a menu item, a row), to the element that had focus before it opened.
- Layers: overlay `z-index: 50`, panel `51`, both portalled to `<body>`. pui's portalled popovers (select 1000, dropdown-menu 60, combobox and multi-select 80, tooltip 90) sit above it. date-picker and color-picker render their popovers inline (absolute), so inside a dialog they live in its scrolling body.
- The panel sets `--pui-font-body`, `--pui-text-base`, `--pui-tracking-body` and `--pui-leading-body` itself, because it renders outside the app's root.
