// Tabler icons at Tabler's own 24px and stroke 2, hidden from assistive tech. CSS sizes each slot by class.
import { IconBox, IconCheck, IconChevronDown, IconGauge, IconPlus, IconStack2, type TablerIcon } from "@tabler/icons-react";

const icon = (Glyph: TablerIcon) => ({ className }: { className?: string }) => <Glyph className={className} aria-hidden="true" />;

export const CheckIcon = icon(IconCheck);
export const ChevronDown = icon(IconChevronDown);
export const GaugeIcon = icon(IconGauge);
export const LayersIcon = icon(IconStack2);
export const BoxIcon = icon(IconBox);
export const PlusIcon = icon(IconPlus);
