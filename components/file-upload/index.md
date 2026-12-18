---
title: File Upload
description: Drop, paste or browse files into a checked list with per-file progress, retry and remove. You run the upload; it renders the state.
component: file-upload
category: base
tags: [file upload, dropzone, drag and drop, upload, progress]
---

Built from parts. `FileUpload` holds the files, the limits and the hidden picker; you arrange
the rest:

```tsx
<FileUpload files={files} onFilesAdded={add} accept="image/*,.pdf" maxSize={5_000_000}>
  <FileUploadDropzone />
  <FileUploadError />
  <FileUploadListHeader onClear={() => setFiles([])} />
  <FileUploadList>
    {files.map((file) => (
      <FileUploadItem key={file.id} file={file} onRemove={() => remove(file.id)} onRetry={() => retry(file.id)} />
    ))}
  </FileUploadList>
</FileUpload>
```

The component never uploads anything. It validates what was dropped or picked and hands you
the accepted files through `onFilesAdded`. You keep each file in `files` and move its `status`
from `queued` to `uploading` to `done` or `error` as your request runs, updating `progress` on
the way.

## States

- **Drop zone:**
  - rest, a 3% hover tint and keyboard focus;
  - drag-over (the edge firms to the text colour, the icon lifts);
  - paste: `Ctrl+V` on the focused zone adds clipboard files;
  - a refused drop (it shakes beside FileUploadError's reasons);
  - disabled;
  - compact (a slim bar once `compactAt` files are listed, or always with `variant="inline"`).
- **Row:**
  - the round icon shows the file kind, or the picture for an image;
  - the line under the name reads `KIND · size`, with the reason after it on an error;
  - the status icon swaps between a clock, a spinner, a check and a warning;
  - `uploading` and `done` show a Progress bar (success tone once done); `error` shows Retry.
- `size` (`sm`, `default`, `lg`) scales the zone, Browse, rows, actions and bar together.
- `rejections` with `onRejectionsChange` makes the refusals controlled; pass `[]` to clear them.
- Remove folds the row shut before `onRemove` runs.
- Image files show a picture in the round icon. Its object URL is released when the file leaves `files`.

Pass children to `FileUploadDropzone` to replace its icon, title and hint.

For a file chip in a chat composer or a sent message, use [Attachment](/components/agents/attachment).

## Migrating

Before parts, `FileUpload` rendered its own zone and list and took `onRemove(id)` /
`onRetry(id)`. Move both onto each `FileUploadItem`, and add the parts above inside the root.
