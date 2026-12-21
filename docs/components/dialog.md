# Dialog

PUI composes Radix Dialog with a labelled header, scrollable body and action footer. The panel and overlay inherit the nearest PUI theme.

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
| `title` | `string` | required | Rendered as the dialog title; the panel is labelled by it. |
| `description` | `string` | – | Rendered under the title; the panel is described by it. |
| `children` | `ReactNode` | – | The body. optional; with none, no body is rendered. |
| `footer` | `ReactNode` | – | actions under the body, right-aligned with a two-unit gap. The header and footer stay put and the body scrolls between them. |
| `width` | `number \| string` | `440px` | any CSS length; a number is px. Capped at the viewport minus a 24px gutter. |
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
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | The size of Cancel and Confirm, to match the footers of the app's other dialogs. |
| `pending` | `boolean` | `false` | Work tracked outside `onConfirm`. While true the confirm button spins, Cancel is disabled and the dialog cannot be dismissed. |
| `onConfirm` | `() => void \| PromiseLike<unknown>` | required | Return nothing and the dialog closes at once. Return a promise and it stays open and pending until the promise settles: it closes on fulfil, and on reject it stays open, no longer pending, for a retry or a cancel. |
| `children` | `ReactNode` | – | Rendered inside the root. Put a `DialogTrigger` here to skip managing `open`. |

## Usage

```tsx
import { Button } from "@/components/pui/button/button";
import { ConfirmDialog, Dialog, DialogContent } from "@/components/pui/dialog/dialog";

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

## Focus and styling

Use `DialogTrigger asChild` to compose a PUI Button. When opened from application state, a modal remembers the previously focused element. Override `onCloseAutoFocus` to choose a different destination.

Pass `closeLabel` to localize the close button. `DialogContent` accepts a ref and exposes the slots `dialog-overlay`, `dialog-content`, `header`, `body` and `footer`. Override `--pui-dialog-width`, `--pui-dialog-scrim` or `--pui-dialog-z-index` in your [theme](../theme.md). The default layer is 52, leaving room for nested menus, tooltips and select lists.
