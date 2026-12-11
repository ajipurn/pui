import { useMemo, useState } from "react";
import { MetricsDashboard, type Filter, type MetricsExport, type Range } from "@/components/pui/screens/metrics-dashboard/metrics-dashboard";
import { ACCOUNT_OPTIONS, metricsFor, REALTIME, SITES, USER, VIEWS } from "./data/metrics-dashboard";
import { useRealtimeDrift } from "./metrics-dashboard-simulation";

/** Export in the gallery: download the CSV the screen hands over. */
function download({ filename, csv }: MetricsExport) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The screen at the docs preview's live size: 1440 × 900, the frame the original renders in. */
export function MetricsDashboardDemo() {
  const [site, setSite] = useState(SITES[0].id);
  const [range, setRange] = useState<Range>("30d");
  const [filters, setFilters] = useState<Filter[]>([]);
  const [views, setViews] = useState(VIEWS);
  const [options, setOptions] = useState(ACCOUNT_OPTIONS);
  const realtime = useRealtimeDrift(REALTIME);
  const data = useMemo(() => metricsFor(site, range, filters), [site, range, filters]);
  return (
    <div style={{ width: "min(1440px, 100%)", height: 900 }}>
      <MetricsDashboard
        sites={SITES}
        site={site}
        onSiteChange={setSite}
        range={range}
        onRangeChange={setRange}
        filters={filters}
        onFiltersChange={setFilters}
        data={data}
        user={USER}
        views={views}
        onSaveView={(view) => setViews((vs) => [...vs, { ...view, id: `view-${vs.length + 1}` }])}
        realtime={realtime}
        accountOptions={options}
        onAccountOptionChange={(id, checked) => setOptions((os) => os.map((o) => (o.id === id ? { ...o, checked } : o)))}
        onExport={download}
      />
    </div>
  );
}
