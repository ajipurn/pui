# Third-party notices

pui includes code from the following projects.

## Arc UI

- Source: https://uiarc.dev (the free component library and its registry items, `https://uiarc.dev/r/<name>.json`)
- License: MIT, as published at https://uiarc.dev/license

Every file copied from Arc UI starts with the comment `From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.` The line after it names what pui changed, such as Arc's tokens renamed to `--pui-*` or a keyboard focus outline. pui also renames Arc's shared files: `arc-foundation.css` is `lib/pui-foundation.css` and `arc-provider.tsx` is `lib/pui-provider.tsx`. Those files are in these folders under `src/components/pui/`:

- `accordion/`
- `action-swap/`
- `badge/`
- `breadcrumb/`
- `button/`
- `calendar/`
- `checkbox/`
- `chip-group/`
- `color-picker/`
- `combobox/`
- `date-picker/`
- `date-range-picker/`
- `dialog/`
- `drawer/`
- `dropdown-menu/`
- `elastic-slider/`
- `expanding-search/`
- `file-dropzone/`
- `hold-to-confirm/`
- `inline-edit/`
- `input/`
- `morph-select/`
- `multi-select/`
- `number-field/`
- `pagination/`
- `password-field/`
- `password-strength/`
- `progress/`
- `radio-group/`
- `rating/`
- `rich-text-editor/`
- `ruler-slider/`
- `search-field/`
- `segmented-control/`
- `select/`
- `signature-pad/`
- `sortable-data-table/`
- `swipe-actions/`
- `switch/`
- `tabs/`
- `tag-input/`
- `text-morph/`
- `textarea/`
- `toggle-group/`
- `tooltip/`
- `user-menu/`

and these shared files under `src/components/pui/`:

- `lib/motion-tokens.ts`
- `lib/pui-foundation.css`
- `lib/pui-provider.tsx`
- `lib/use-today.ts`
- `motion-tokens.ts`

The built package carries the same code in `dist/`.

```text
MIT License

Copyright (c) 2026 Elia Kuratli

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Panelo UI

- Source: https://www.paneloui.com (the free blocks and their registry items, `https://www.paneloui.com/r/<name>.json`)
- License: MIT, as published in https://github.com/raycanvas-ai/paneloui

Every file copied from Panelo UI starts with the comment `From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.` The line after it names what pui changed, such as Tailwind classes rewritten as CSS modules or the theme tokens scoped to the component. Those files are in these folders:

- `src/components/pui/blocks/app-sidebar/` (the theme tokens only; the rest of this block is pui's own code)
- `src/components/pui/blocks/resource-sidebar/`
- `src/components/pui/nav-sidebar/`
- `src/components/pui/screens/crm-company/`
- `src/demos/resource-sidebar-demo.tsx` and `src/demos/resource-sidebar-demo.module.css`

The built package carries the code from the `src/components/pui/` folders in `dist/`; the demo files are not part of it.

```text
MIT License

Copyright (c) 2026 Raycanvas

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
