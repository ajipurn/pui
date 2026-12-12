import { CodeBlock } from "./code-block";

// This registry and the raw TSX are requested only when the code tab opens.
const sources = import.meta.glob<string>("./demos/*-demo.tsx", { query: "?raw", import: "default" });

export async function loadSource(key: string) {
  const path = `./demos/${key}-demo.tsx`;
  const code = await sources[path]();
  return { default: () => <CodeBlock title={`src/${path.slice(2)}`} code={code} tall /> };
}
