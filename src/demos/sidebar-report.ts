/** Logs a sidebar callback and its arguments, so the gallery's Playwright checks can read them from the console. */
export function report(name: string, ...args: unknown[]) {
  const plain = (_key: string, value: unknown) => (value && typeof value === "object" && "$$typeof" in value ? "[element]" : value);
  console.debug("[sidebar]", name, JSON.stringify(args, plain));
}
