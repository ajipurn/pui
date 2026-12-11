# Tabs (`pui/tabs`)

Vendored from Arc UI's free `tabs` registry item (Radix Tabs). Exports: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`. API is Arc's; nothing renamed or added as a prop.

## API

| Component | Prop | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `Tabs` | `value` | `string` | – | Controlled active tab. |
| | `defaultValue` | `string` | – | Uncontrolled start tab. |
| | `onValueChange` | `(value: string) => void` | – | Called on every change, controlled or not. |
| | `...props` | Radix `Tabs.Root` props | – | `activationMode`, `className`, `style`, `dir`. |
| `TabsList` | `aria-label` | `string` | – | Name the strip. Other Radix List props (`loop`, default true). |
| `TabsTrigger` | `value` (required) | `string` | – | `disabled` skips the tab for keys and clicks. `children` is a ReactNode. |
| `TabsContent` | `value` (required) | `string` | – | `forceMount` keeps it mounted and skips the slide. |

pui adaptations (no API change): a label that holds an element (icon, dot) lays out as an inline flex row with an 8px gap, centred; a clicked tab takes focus without the keyboard ring (Radix focuses tabs from mousedown, which Chrome otherwise rings on a fresh page); tabs, scroll buttons and panels draw pui's keyboard outline; buttons inherit letter-spacing.

Behaviour: ArrowLeft/ArrowRight move and activate (looping), Home/End jump, Tab moves into the active panel (`tabindex=0`). The highlight glides between tabs; panels slide 8px the way the selection moved and the height springs. A long strip scrolls with edge buttons. Reduced motion: instant highlight and a short crossfade.

## Usage

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "pui/tabs";

const [tab, setTab] = useState("runs");
<Tabs value={tab} onValueChange={setTab}>
  <TabsList aria-label="Agent">
    <TabsTrigger value="runs">Runs</TabsTrigger>
    <TabsTrigger value="settings">Settings{dirty && <Dot />}</TabsTrigger>
  </TabsList>
  <TabsContent value="runs"><RunsTab /></TabsContent>
  <TabsContent value="settings"><SettingsTab /></TabsContent>
</Tabs>
```

## For the template

- The kit's `tabs={[…]}` + single `children` panel becomes one `TabsTrigger` and one `TabsContent` per tab. `onChange` is `onValueChange` (a `string`; cast to your union).
- `actions` beside the strip: put the `TabsList` and the actions in your own flex row inside `Tabs` (only one `TabsContent` follows it per tab).
- A disabled tab is `disabled` on `TabsTrigger` (Radix sets the `disabled` attribute and `data-disabled`, not `aria-disabled`).
- Not covered: `orientation="vertical"` is passed to Radix (Up/Down keys work) but has no vertical styling, and there is no `size` prop (the strip is 40px tall, `--pui-control-height-md` like a SegmentedControl: 32px tabs, `--pui-control-height-sm`, in a 3px padded, 1px bordered shell). No template page uses either today.
