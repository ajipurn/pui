# File dropzone

```tsx
import { FileDropzone, FileButton } from "@/components/pui/file-dropzone/file-dropzone";

<FileDropzone label="Attach documents" accept=".txt,.pdf" maxFiles={4}
  maxSize={5 * 1024 ** 2} onFilesChange={setAttachments} />

<FileDropzone label="Add to the draft" onFiles={appendFiles}>
  <Editor />
  <FileButton onFiles={appendFiles}>Choose files</FileButton>
</FileDropzone>
```

## File sources

The default picker supports browsing, dropping and pasting files. With a custom child region, provide your own keyboard-accessible picker. Paste works while the region has focus or is hovered and leaves editable fields alone.

`label`, `description`, `note` and `dropLabel` customize the default picker. `multiple` defaults to true and limits each selection when false. `accept` supports comma-separated file extensions, MIME types and wildcards. `maxSize` limits bytes per file. The dropzone reports a rejection in an alert and keeps valid files from the same selection. Validate files again on the server.

## List mode

Omit `onFiles` to let PUI keep a removable list. `onFilesChange` receives the current array of local files after additions and removals. `maxFiles` counts the entire list. Set `listPlacement` to `inside` or `below` (default) and `compactAt` to the number of files that triggers a smaller picker, initially 3.

`defaultItems` seeds the list with `FileDropzoneItem` values. Each needs a unique `id`, `name` and byte `size`. A remote item can supply a `preview` URL. An item with no local `file` stays out of `onFilesChange`.

```tsx
<FileDropzone label="Upload" onUpload={async (item, { signal, onProgress }) => {
  if (!item.file) throw new Error("File unavailable");
  await sendFile(item.file, { signal, onProgress });
}} />
```

The application supplies `sendFile`. The optional `onUpload` callback runs per newly accepted file. Report progress in percent from 0 to 100. Resolve to mark the file uploaded or reject with an error to show a retry button. Set `retryable: false` on a seeded failure to omit retry. Pass the provided abort signal to the transport. Removing an uploading file or unmounting the dropzone aborts its signal.

## Application-managed mode

Pass `onFiles(files)` to receive only new accepted files and manage the list and uploads yourself. Supplying `children` turns the region into a drop target for its contents. List props are unavailable in this mode.

`FileButton` takes PUI Button props, `accept`, `multiple` and `onFiles`. It opens a file picker and supports choosing the same file again. Its `accept` is a native chooser hint. `formatFileSize(bytes)` returns a display string using powers of 1024.
