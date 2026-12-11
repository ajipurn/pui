import { useEffect, useState } from "react";
import type { Realtime } from "@/components/pui/screens/metrics-dashboard/metrics-dashboard";

/** Online now for the gallery: every 4 seconds the count drifts and a new minute joins the bars. */
export function useRealtimeDrift(start: Realtime): Realtime {
  const [realtime, setRealtime] = useState(start);
  useEffect(() => {
    const t = window.setInterval(() => {
      setRealtime((r) => ({
        online: Math.max(96, Math.min(184, r.online + Math.round((Math.random() - 0.45) * 9))),
        perMinute: [...r.perMinute.slice(1), 0.5 + Math.random() * 0.5],
      }));
    }, 4000);
    return () => window.clearInterval(t);
  }, []);
  return realtime;
}
