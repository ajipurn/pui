import { ClaudeMark, GeminiMark, OpenAIMark } from "@/components/pui/blocks/agent-orchestrator/icons";
import type { OrchestratorLead, OrchestratorSubtask, OrchestratorWorker } from "@/components/pui/blocks/agent-orchestrator/agent-orchestrator";
import type { LaneScript, RunScript } from "../agent-orchestrator-simulation";

export const sampleGoal = "Compare our pricing page with four competitors and suggest changes";

export const sampleLead: OrchestratorLead = { name: "Claude Opus 5.5", mark: <ClaudeMark /> };

export const sampleWorkers: OrchestratorWorker[] = [
  { id: "sonnet", name: "Claude Sonnet 5.5", mark: <ClaudeMark /> },
  { id: "haiku", name: "Claude Haiku 5.5", mark: <ClaudeMark /> },
  { id: "gemini", name: "Gemini 3.8 Flash", mark: <GeminiMark /> },
  { id: "luna", name: "GPT-6 Luna", mark: <OpenAIMark /> },
];

export const samplePlan: OrchestratorSubtask[] = [
  { id: "notewise", title: "Notewise seat pricing", instruction: "Compare Notewise seat pricing and limits with our Team plan", workerId: "sonnet" },
  { id: "paperlane", title: "Paperlane free tier", instruction: "Check what the Paperlane free tier includes and caps", workerId: "haiku" },
  { id: "quillstack", title: "Quillstack discounts", instruction: "Find the Quillstack annual discount and trial terms", workerId: "gemini" },
  { id: "driftboard", title: "Driftboard add-ons", instruction: "Map the Driftboard business tier and its paid add-ons", workerId: "luna" },
];

/** What each sample lane does; quillstack's fetch fails with a 503 and retries after two seconds. */
const lanes: Record<string, LaneScript> = {
  notewise: {
    beats: [
      [0, "tool", "Web search", "notewise pricing per seat 2026"],
      [390, "out", "The pricing page and a September changelog post are the top results"],
      [1500, "res", "6 results"],
      [1500, "tool", "Fetch page", "notewise.io/pricing"],
      [2100, "out", "Team is $10 per seat on yearly billing and includes unlimited guests"],
      [3810, "res", "Read 3,140 words"],
      [3810, "tool", "Read file", "docs/pricing.md"],
      [4230, "out", "Our Team plan is $12 per seat and caps guests at 5 per workspace"],
      [5430, "res", "Read 212 lines"],
      [5430, "tool", "Write findings"],
      [5910, "out", "Notewise undercuts our Team plan by $2 per seat and adds unlimited guests"],
      [7350, "done", "Notewise undercuts our Team plan by $2 per seat and adds unlimited guests."],
    ],
    usage: [
      [420, 873, 0.002], [780, 2100, 0.005], [1200, 2900, 0.007], [1560, 3400, 0.009], [2100, 4000, 0.01], [2130, 7200, 0.017],
      [2670, 8400, 0.02], [2700, 11100, 0.026], [3240, 11800, 0.027], [3270, 15000, 0.034], [3840, 17000, 0.039], [3900, 18700, 0.043],
      [4230, 19200, 0.044], [4260, 20900, 0.048], [4650, 21800, 0.05], [4680, 23100, 0.053], [5040, 23800, 0.054], [5070, 25500, 0.058],
      [5460, 27700, 0.063], [5940, 28700, 0.068], [6420, 29800, 0.073], [6930, 30300, 0.076], [7350, 31200, 0.079],
    ],
  },
  paperlane: {
    beats: [
      [0, "tool", "Fetch page", "paperlane.com/pricing"],
      [480, "out", "The free plan allows 5 members, 2 GB of storage and 30 days of history"],
      [1920, "res", "Read 2,260 words"],
      [1920, "tool", "Web search", "paperlane free plan limits"],
      [2280, "out", "A help article confirms the free plan has no guest seats"],
      [3420, "res", "4 results"],
      [3420, "tool", "Read file", "docs/pricing.md"],
      [3750, "out", "Our free plan stops at 3 members and 1 GB of storage"],
      [4740, "res", "Read 212 lines"],
      [4740, "tool", "Write findings"],
      [5130, "out", "Paperlane fits 5 members on its free plan where ours stops at 3"],
      [6365, "done", "Paperlane fits 5 members on its free plan where ours stops at 3."],
    ],
    usage: [
      [510, 2500, 0.0002], [960, 3100, 0.0003], [990, 4900, 0.0005], [1440, 5700, 0.0006], [1470, 7400, 0.0007], [1920, 8200, 0.0008],
      [1950, 10100, 0.001], [2340, 10900, 0.0011], [2700, 11800, 0.0012], [3090, 12600, 0.0013], [3480, 13300, 0.0015], [3780, 14500, 0.0016],
      [4110, 15700, 0.0017], [4440, 16800, 0.0018], [4770, 18300, 0.0019], [5600, 19000, 0.002], [6365, 19500, 0.0021],
    ],
  },
  quillstack: {
    beats: [
      [0, "tool", "Web search", "quillstack annual billing discount"],
      [360, "out", "The pricing page and a billing FAQ both cover yearly plans"],
      [1470, "res", "5 results"],
      [1470, "tool", "Fetch page", "quillstack.dev/pricing"],
      [1890, "out", "Annual billing saves 20 percent and the trial runs for 14 days"],
      [2745, "err", "The page returned 503 Service Unavailable", 2000],
      [4745, "retry"],
      [4745, "tool", "Fetch page", "quillstack.dev/pricing"],
      [5190, "out", "Annual billing saves 20 percent and the trial runs for 14 days"],
      [6480, "res", "Read 1,980 words"],
      [6480, "tool", "Write findings"],
      [6840, "out", "Quillstack leads with a 20 percent yearly saving, and we never show ours"],
      [7925, "done", "Quillstack leads with a 20 percent yearly saving, and we never show ours."],
    ],
    usage: [
      [420, 834, 0.0003], [780, 1700, 0.0006], [1170, 2500, 0.001], [1500, 3400, 0.0013], [1920, 6300, 0.0028], [2340, 7500, 0.0033],
      [2370, 9500, 0.004], [2760, 10000, 0.0043], [2790, 13200, 0.0052], [5190, 13600, 0.0054], [5220, 16400, 0.0061], [5610, 17200, 0.0064],
      [5640, 19600, 0.0071], [6030, 20000, 0.0073], [6060, 22800, 0.0081], [6480, 23800, 0.0087], [6510, 27000, 0.0099], [7260, 27700, 0.0106],
      [7650, 28400, 0.0114], [7925, 28900, 0.0122],
    ],
  },
  driftboard: {
    beats: [
      [0, "tool", "Web search", "driftboard business plan sso"],
      [364, "out", "Found the pricing page and an add-ons comparison table"],
      [1440, "res", "7 results"],
      [1440, "tool", "Fetch page", "driftboard.app/pricing"],
      [1950, "out", "Business is $18 per seat, and SSO is a $4 add-on per seat"],
      [3540, "res", "Read 2,710 words"],
      [3540, "tool", "Read file", "docs/pricing.md"],
      [3900, "out", "We include SSO only on Enterprise, which has no public price"],
      [4950, "res", "Read 212 lines"],
      [4950, "tool", "Write findings"],
      [5370, "out", "Driftboard sells SSO as a $4 add-on, while ours needs a sales call"],
      [6645, "done", "Driftboard sells SSO as a $4 add-on, while ours needs a sales call."],
    ],
    usage: [
      [390, 961, 0.0004], [750, 1600, 0.0007], [1110, 2000, 0.001], [1140, 2500, 0.0012], [1470, 3300, 0.0016], [1980, 6600, 0.003],
      [2490, 7100, 0.0033], [2520, 10000, 0.0048], [3030, 11400, 0.0053], [3060, 13600, 0.0062], [3570, 17000, 0.0078], [3930, 18100, 0.0083],
      [4290, 19400, 0.0089], [4650, 20800, 0.0096], [4980, 22300, 0.0103], [5430, 22900, 0.0107], [5850, 23500, 0.011], [6270, 24300, 0.0116],
      [6645, 24700, 0.0121],
    ],
  },
};

const summary = [
  "We charge more than Notewise and Quillstack for a smaller package, and our free plan is the tightest of the five. ",
  "Three changes would close the gap:\n",
  "- Cut Team to $10 per seat on yearly billing to match Notewise.\n",
  "- Raise the free plan from 3 to 5 members, as Paperlane does.\n",
  "- Show the yearly saving on the page and sell SSO as a paid add-on.",
];

export const sampleRunScript: RunScript = { lanes, summary };

/* The examples: two lanes, a long goal and a long worker name, no scripted lanes. */

export const exampleGoal =
  "Audit the onboarding emails in every locale we ship, flag each string that still names the old plans, and draft replacements that use the new plan names";

export const exampleLead: OrchestratorLead = { name: "Claude Opus 5.5", mark: <ClaudeMark /> };

export const exampleWorkers: OrchestratorWorker[] = [
  { id: "dach", name: "Claude Haiku 5.5 for the German, Austrian and Swiss locales", mark: <ClaudeMark /> },
  { id: "apac", name: "Gemini 3.8 Flash", mark: <GeminiMark /> },
];

export const examplePlan: OrchestratorSubtask[] = [
  { id: "dach", title: "German emails", instruction: "Flag the old plan names in de-DE, de-AT and de-CH", workerId: "dach" },
  { id: "apac", title: "Japanese and Korean emails", instruction: "Flag the old plan names in ja-JP and ko-KR", workerId: "apac" },
];

export const exampleRunScript: RunScript = {
  lanes: {},
  summary: ["Both locale groups still name the old Team and Business plans in the welcome and trial-ending emails. ", "Replacements are drafted for all 14 strings."],
};
