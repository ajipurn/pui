import type { MorphSelectItem, MorphSelectOption } from "./morph-select";

type Section = {
  key: string;
  label?: string;
  options: MorphSelectOption[];
};
type Group = Section & { start: number; size: number };

export function sectionsOf(items: MorphSelectItem[]) {
  const sections: Section[] = [];
  let loose: Section | undefined;
  items.forEach((item, index) => {
    if ("options" in item) {
      sections.push({ ...item, key: `group-${index}` });
      loose = undefined;
    } else {
      if (!loose) {
        loose = { key: `loose-${index}`, options: [] };
        sections.push(loose);
      }
      loose.options.push(item);
    }
  });
  return sections;
}

// Each heading takes one slot. Keyboard navigation skips headings and disabled
// options, while aria-posinset counts every option within its original group.
export function indexMenu(sections: Section[], query = "") {
  const groups: Group[] = [];
  const rows: Group[] = [];
  const enabled: MorphSelectOption[] = [];
  const byValue = new Map<string, { row: number; at: number; option: MorphSelectOption }>();
  for (const section of sections) {
    const options = query ? section.options.filter(({ label, meta, keywords }) =>
      `${label} ${meta ?? ""} ${keywords ?? ""}`.toLowerCase().includes(query)) : section.options;
    if (!options.length) continue;
    const group = { ...section, options, size: options.length, start: rows.length + (section.label ? 1 : 0) };
    groups.push(group);
    if (group.label) rows.push(group);
    for (const option of options) {
      byValue.set(option.value, { row: rows.length, at: option.disabled ? -1 : enabled.length, option });
      if (!option.disabled) enabled.push(option);
      rows.push(group);
    }
  }
  return { groups, rows, enabled, byValue };
}

// Keep labelled groups intact even if only a few options, or a distant
// keyboard target, are present. The heading itself stays at its real offset.
export function visibleGroups(rows: Group[], indices: number[]) {
  const groups = new Map<Group, MorphSelectOption[]>();
  for (const index of indices) {
    const group = rows[index];
    if (index < group.start) continue;
    let options = groups.get(group);
    if (!options) {
      options = [];
      groups.set(group, options);
    }
    options.push(group.options[index - group.start]);
  }
  return Array.from(groups, ([group, options]) => ({ ...group, options }));
}
