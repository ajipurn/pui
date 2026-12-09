import type { ReactNode } from "react";

export interface TraceSpan {
  id: string;
  name: string;
  service: string;
  parent?: string;
  /** Milliseconds from the start of the trace. */
  start: number;
  /** Milliseconds. */
  duration: number;
  /** true, or a short badge text such as "503". */
  error?: boolean | string;
  /** Marks the span to highlight; otherwise the span with the most time of its own is picked. */
  slow?: boolean;
}

export interface TraceService {
  id: string;
  label: string;
  /** SVG path data on a 24 by 24 viewBox painted in color, an image URL, or any ReactNode. */
  icon?: ReactNode;
  color?: string;
  /** Replaces the hover tag text. */
  detail?: string;
}

export interface TraceLabels {
  slow?: string;
  error?: string;
  spans?: string;
  services?: string;
}

const DEFAULT_LABELS: Required<TraceLabels> = { slow: "Slow", error: "Error", spans: "spans", services: "services" };

/** One span, placed in tree order. Times are relative to the start of the trace. */
export interface Row {
  span: TraceSpan;
  depth: number;
  parent: number;
  start: number;
  end: number;
  duration: number;
  service: number;
  /** Badge text of a failed span. */
  error: string | null;
  slow: boolean;
}

export interface ServiceNode {
  id: string;
  label: string;
  icon?: ReactNode;
  color?: string;
  tag: string;
  depth: number;
  parent: number;
  /** Vertical slot in the tidy tree; fractional for parents centred over their children. */
  slot: number;
  rows: number[];
  /** The edge that carries the request in, or -1 for the root service. */
  inbound: number;
}

/** A call from one service to another, carried by the first span that crosses it. */
export interface ServiceEdge {
  from: number;
  to: number;
  row: number;
}

export interface TraceModel {
  rows: Row[];
  nodes: ServiceNode[];
  edges: ServiceEdge[];
  total: number;
  slow: number;
  title: string;
  slots: number;
  maxDepth: number;
  /** Edges and nodes on the way from the root service to the slow span's service. */
  slowEdges: Set<number>;
  slowNodes: Set<number>;
  labels: Required<TraceLabels>;
  ariaLabel: string;
}

const ms = (v: number) => `${Math.round(v)} ms`;

/** The span's own time: its duration less the union of its children's spans. */
function selfTime(rows: Row[], index: number) {
  const row = rows[index];
  const kids = rows
    .filter((r) => r.parent === index)
    .map((r) => [Math.max(r.start, row.start), Math.min(r.end, row.end)] as const)
    .filter(([a, b]) => b > a)
    .sort((a, b) => a[0] - b[0]);
  let covered = 0;
  let reach = row.start;
  for (const [a, b] of kids) {
    if (b <= reach) continue;
    covered += b - Math.max(a, reach);
    reach = b;
  }
  return row.duration - covered;
}

export function buildModel(
  spans: TraceSpan[],
  services: TraceService[],
  title: string | undefined,
  labelsIn: TraceLabels | undefined,
  hideMap: boolean,
): TraceModel {
  const labels = { ...DEFAULT_LABELS, ...labelsIn };
  const byId = new Map(spans.map((s) => [s.id, s]));
  const children = new Map<string | undefined, TraceSpan[]>();
  for (const s of spans) {
    const key = s.parent !== undefined && byId.has(s.parent) && s.parent !== s.id ? s.parent : undefined;
    children.set(key, [...(children.get(key) ?? []), s]);
  }
  for (const list of children.values()) list.sort((a, b) => a.start - b.start);

  const t0 = spans.length ? Math.min(...spans.map((s) => s.start)) : 0;
  const ordered: { span: TraceSpan; depth: number; parent: number }[] = [];
  const seen = new Set<string>();
  const visit = (s: TraceSpan, depth: number, parent: number) => {
    if (seen.has(s.id)) return;
    seen.add(s.id);
    const index = ordered.length;
    ordered.push({ span: s, depth, parent });
    for (const c of children.get(s.id) ?? []) visit(c, depth + 1, index);
  };
  for (const root of children.get(undefined) ?? []) visit(root, 0, -1);

  // Services: the listed order first, then any service only the spans name.
  const serviceIds: string[] = [];
  for (const s of services) if (ordered.some((o) => o.span.service === s.id) && !serviceIds.includes(s.id)) serviceIds.push(s.id);
  for (const o of ordered) if (!serviceIds.includes(o.span.service)) serviceIds.push(o.span.service);
  const serviceIndex = new Map(serviceIds.map((id, i) => [id, i]));

  const rows: Row[] = ordered.map(({ span, depth, parent }) => ({
    span,
    depth,
    parent,
    start: span.start - t0,
    end: span.start - t0 + span.duration,
    duration: span.duration,
    service: serviceIndex.get(span.service)!,
    error: span.error ? (typeof span.error === "string" ? span.error : labels.error) : null,
    slow: false,
  }));
  const total = rows.length ? Math.max(...rows.map((r) => r.end)) : 0;

  let slow = rows.findIndex((r) => r.span.slow);
  if (slow < 0 && rows.length) {
    let best = -Infinity;
    rows.forEach((_, i) => {
      const own = selfTime(rows, i);
      if (own > best) {
        best = own;
        slow = i;
      }
    });
  }
  if (slow >= 0) rows[slow].slow = true;

  const edges: ServiceEdge[] = [];
  rows.forEach((r, i) => {
    if (r.parent < 0) return;
    const from = rows[r.parent].service;
    if (from === r.service || edges.some((e) => e.from === from && e.to === r.service)) return;
    edges.push({ from, to: r.service, row: i });
  });

  const nodes: ServiceNode[] = serviceIds.map((id) => {
    const def = services.find((s) => s.id === id);
    const mine = rows.map((r, i) => (r.service === serviceIndex.get(id) ? i : -1)).filter((i) => i >= 0);
    const sum = mine.reduce((acc, i) => acc + rows[i].duration, 0);
    const label = def?.label ?? id;
    return {
      id,
      label,
      icon: def?.icon,
      color: def?.color,
      tag: def?.detail ?? `${label}, ${mine.length} ${mine.length === 1 ? "span" : "spans"}, ${ms(sum)}`,
      depth: 0,
      parent: -1,
      slot: 0,
      rows: mine,
      inbound: -1,
    };
  });

  // The service tree follows the first call into each service; later calls are drawn but do not move it.
  edges.forEach((e, i) => {
    const node = nodes[e.to];
    if (node.inbound >= 0 || e.to === rows[0]?.service) return;
    node.inbound = i;
    node.parent = e.from;
  });
  const kids = (n: number) => edges.filter((e, i) => nodes[e.to].inbound === i && e.from === n).map((e) => e.to);
  let next = 0;
  let maxDepth = 0;
  const place = (n: number, depth: number, trail: Set<number>) => {
    const node = nodes[n];
    node.depth = depth;
    maxDepth = Math.max(maxDepth, depth);
    const list = kids(n).filter((k) => !trail.has(k));
    if (!list.length) {
      node.slot = next++;
      return;
    }
    for (const k of list) place(k, depth + 1, new Set([...trail, k]));
    node.slot = (nodes[list[0]].slot + nodes[list[list.length - 1]].slot) / 2;
  };
  nodes.forEach((n, i) => {
    if (n.parent < 0) place(i, 0, new Set([i]));
  });

  const slowEdges = new Set<number>();
  const slowNodes = new Set<number>();
  for (let n = slow >= 0 ? rows[slow].service : -1; n >= 0 && !slowNodes.has(n); n = nodes[n].parent) {
    slowNodes.add(n);
    if (nodes[n].inbound >= 0) slowEdges.add(nodes[n].inbound);
  }

  const name = title ?? rows[0]?.span.name ?? "";
  const list = nodes.map((n) => n.label).join(", ");
  const parts = [
    `Distributed trace of ${name} across ${nodes.length} ${nodes.length === 1 ? "service" : "services"}, ${ms(total)} in total.`,
    hideMap
      ? `Spans build one by one along a timeline as the request reaches ${list}.`
      : `Spans build one by one along a timeline as the request reaches ${list}, and each service lights up in a service map.`,
  ];
  if (slow >= 0) parts.push(`${rows[slow].span.name} in ${nodes[rows[slow].service].label} is the slow span at ${ms(rows[slow].duration)}.`);
  for (const r of rows) if (r.error) parts.push(`${r.span.name} in ${nodes[r.service].label} fails with ${r.error}.`);

  return {
    rows,
    nodes,
    edges,
    total,
    slow,
    title: name,
    slots: Math.max(1, next),
    maxDepth,
    slowEdges,
    slowNodes,
    labels,
    ariaLabel: parts.join(" "),
  };
}
