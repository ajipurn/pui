# file-dropzone (v0.3.0)

pui adds two things to Arc's File dropzone. Arc's list mode and the uiarc preview are unchanged.

- A simple mode: pass `onFiles` and the dropzone hands each drop, pick or paste to the app. It keeps no list and starts no upload. With `children` it becomes a drop region around the app's own content instead of showing the prompt.
- `FileButton`: a pui `Button` that opens the file picker and calls `onFiles`.

Both are exported from `@/components/pui/file-dropzone/file-dropzone`, next to `FileDropzone` and `formatFileSize`.

## FileDropzone, simple mode

`FileDropzoneProps` is now `FileDropzoneListProps | FileDropzoneSimpleProps`. Passing `onFiles` selects the simple mode. TypeScript rejects the list-mode props there (`maxFiles`, `onFilesChange`, `defaultItems`, `onUpload`, `listPlacement`, `compactAt`) and rejects `children` in list mode.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onFiles` | `(files: File[]) => void` | required | Gets the files of one drop, pick or paste that pass `accept` and `maxSize`. Not called when every file is refused. |
| `children` | `ReactNode` | none | Turns the target into a region around this content (see below). |
| `accept` | `string` | none | The input's accept syntax: `"image/png,image/jpeg"`, `"image/*"`, `".pdf"`. |
| `multiple` | `boolean` | `true` | With `false`, only the first file of a drop is taken, and the error line says "You can add one file at a time." |
| `maxSize` | `number` (bytes) | none | Larger files are refused on the error line. |
| `label` | `string` | `"Add files"` | The prompt's heading. For a region, its accessible name. |
| `description` | `string` | `"Drop files here or choose from your device"` | Prompt only. |
| `note` | `string` | `"Accepted: <accept>"`, or no note without `accept` | Prompt only. |
| `dropLabel` | `string` | `"Drop to add files"` (`"Drop to add the file"` when `multiple` is false) | Prompt only. |

The simple mode keeps everything else from Arc's drop target: hover and drag states, the drop copy, the pointer glow, the shake on refusal, paste while the pointer is over it or focus is inside it, the error line (`role="alert"`), and the polite status line ("2 files added.").

Refusals, in order of precedence, one message per drop:
- type: "notes.csv is not an accepted file type." or "Some files were not added because their type is not accepted."
- size: "scan.png is larger than 5 MB." or "Some files were not added because they are larger than 5 MB."
- count (`multiple={false}`): "You can add one file at a time."

The files that pass still reach `onFiles` when others are refused.

### Region (`children`)

```tsx
<FileDropzone onFiles={addFiles} accept={IMAGES.join(",")} maxSize={10 * MB} label="Drop images to attach">
  <div className="space-y-2 p-3">…composer…</div>
</FileDropzone>
```

- The region is a `div` with `role="group"` and `aria-label={label}`. It renders the children in place of the prompt, with no button and no file input of its own.
- At rest it draws nothing: no surface, no edge, and the text colour is inherited.
- While a file is held over it, it draws a 2px accent edge, and the glow and wash follow the pointer. It never breathes or shakes, so the content under it holds still.
- Refusals show on the error line under the region.

## FileButton

`FileButtonProps = Omit<ButtonProps, "type"> & { accept?: string; multiple?: boolean; onFiles: (files: File[]) => void }`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onFiles` | `(files: File[]) => void` | required | Gets the picked files, unfiltered. The picker itself offers only `accept`. |
| `accept` | `string` | none | Passed to the file input. |
| `multiple` | `boolean` | `false` | |
| `variant`, `size`, `loading`, `disabled`, … | from `ButtonProps` | Button's defaults (`primary`, `md`) | Sizes `xs` / `sm` / `md` / `lg`. `loading` and `disabled` do not open the picker. A caller's `onClick` runs first, and `preventDefault()` there keeps the picker closed. |

The ref goes to the button. The hidden file input is a sibling of the button (`hidden`), so it takes no space in a flex or grid row.

```tsx
<FileButton accept={IMAGES.join(",")} multiple onFiles={addFiles} size="sm" variant="ghost" disabled={room <= 0}>
  <Paperclip /> Attach
</FileButton>
```

## For the template (replacing `src/ui/Dropzone.tsx`)

- `Dropzone` maps to `FileDropzone` with `onFiles` and `children`. `accept` becomes a comma-separated string: `accept={IMAGES.join(",")}`.
- `className` is not a prop. Put spacing and borders on a child (`<div className="space-y-2 p-3">`), and put outer margins on a wrapper. The `.dropzone` and `[data-drop-target]` rules in `kit.css` can go.
- react-aria's DropZone gave a drop of the wrong type the "cancel" operation, so its ring never showed and the drop was ignored without a word. pui shows the drag state for any file, then refuses a wrong type on the error line, with an alert. Images dropped with other files still go through.
- react-aria rendered a visually hidden focusable button in the zone for keyboard paste. The pui region has no such stop. Keyboard users attach with the `FileButton` in the region, or paste while focus is inside it. Text fields keep handling their own paste, as the template's `Textarea onPaste` does now; the dropzone ignores paste in inputs and textareas, so a file is never added twice.
- `FileButton`: `isDisabled` becomes `disabled`, `pending` becomes `loading`, and `accept` is a string. `multiple` is unchanged.
- The simple mode has no `maxFiles`. The app keeps enforcing its own count, as `AgentDetailPage` does with `room`.
