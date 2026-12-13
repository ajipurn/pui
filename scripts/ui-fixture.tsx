import { createRoot } from "react-dom/client";
import { Button, ButtonLink } from "../src/components/pui/button/button";
import { Input } from "../src/components/pui/input/input";
import { Dialog, DialogTrigger, DialogContent } from "../src/components/pui/dialog/dialog";
import { DataGrid } from "../src/components/pui/data-grid/data-grid";
import { DatePicker } from "../src/components/pui/date-picker/date-picker";
import { Combobox } from "../src/components/pui/combobox/combobox";
import { FileDropzone } from "../src/components/pui/file-dropzone/file-dropzone";
import { SearchField } from "../src/components/pui/search-field/search-field";
import { Select } from "../src/components/pui/select/select";
import { PuiProvider, type PuiLinkProps } from "../src/components/pui/pui-provider/pui-provider";
import { PuiTheme } from "../src/components/pui/theme/theme";

// Exercise an application embedding an independently branded section.
const mount = document.createElement("div");
let attempts = 0;
document.body.append(mount);
createRoot(mount).render(
  <PuiProvider link={(props: PuiLinkProps) => <a {...props} data-router="custom" />}>
    <Button>Unthemed action</Button>
    <Dialog>
      <DialogTrigger asChild><Button>Open filters</Button></DialogTrigger>
      <DialogContent title="Filters">
        <form aria-label="Report filters">
          <Button>Report</Button>
          <Combobox label="Location" name="location" options={[
            { value: "jkt", label: "Jakarta" }, { value: "kul", label: "Kuala Lumpur" },
          ]} />
          <DatePicker label="Start day" value={new Date(2028, 1, 29)} />
        </form>
      </DialogContent>
    </Dialog>
    <form aria-label="Search test">
      <SearchField label="Uncontrolled search" defaultValue="Orbit" />
      <Button type="reset">Restore search</Button>
    </form>
    <FileDropzone label="Upload test" onUpload={async (item, { onProgress, signal }) => {
      if (++attempts === 1) throw new Error("Try again");
      if (item.name === "cancel.txt") {
        onProgress(42);
        await new Promise<void>((resolve) => signal.addEventListener("abort", () => {
          mount.dataset.aborted = item.name;
          resolve();
        }, { once: true }));
      }
    }} />
    <PuiTheme appearance="dark" accent="rose" scale={2} tokens={{ "--pui-surface-raised": "#1f2630" }}>
      <Button>Outer action</Button>
      <PuiTheme scale={0.5} density="compact" radius="none">
        <form aria-label="Settings test">
          <Input label="Nested name" hideLabel name="name" />
          <Select label="Review policy" name="policy" defaultValue="ask"
            options={[{ value: "ask", label: "Ask" }, { value: "", label: "Skip" }]} />
          <ButtonLink href="#theme">Custom adapter</ButtonLink>
        </form>
      </PuiTheme>
    </PuiTheme>
    <div className="light">
      <PuiTheme appearance="dark" accent="jade" motion="reduced">
        <DataGrid label="Remote accounts" columns={[{ key: "name", label: "Account" }]} maxHeight={320}
          dataSource={{
            blockSize: 100,
            async getRows({ start, end }) {
              const rows = Array.from({ length: end - start }, (_, i) => ({
                id: String(start + i), name: `Account ${start + i}`,
              }));
              mount.dataset.ranges = (mount.dataset.ranges ?? "") + `[${start},${end})`;
              return { rows, rowCount: 10000 };
            },
          }} />
      </PuiTheme>
    </div>
  </PuiProvider>,
);
