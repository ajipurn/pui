/** The scripted calendar conversation the demo plays, one exchange per listening turn, then from the top. */
export const EXCHANGES = [
  {
    user: "Can you move my three o'clock with Marcus to tomorrow morning?",
    assistant: "Done. You're meeting Marcus at 9:30 tomorrow, and I let him know.",
  },
  {
    user: "What does the rest of my afternoon look like?",
    assistant: "Just the design review with Jasmine at 4. After that you're clear.",
  },
  {
    user: "Remind me to send the Q3 notes after the review.",
    assistant: "Okay. I'll remind you at 5 to send the Q3 notes.",
  },
] as const;

export const PROMPT = "Tap the orb and ask about your calendar.";
export const NOTE = "Uses your microphone level only, if you allow it.";
export const WAITING = "Waiting for microphone permission";

/** Timing of the script, in ms, measured from the original. */
export const TIMING = {
  /** From the start of listening to the first word of the person. */
  firstUserWord: 900,
  /** From the start of speaking to the first word of the assistant. */
  firstAssistantWord: 260,
  /** After the last word of the person, before thinking. */
  endOfTurn: 700,
  thinking: 1500,
  /** After the assistant's last word, before listening again. */
  afterReply: 1300,
} as const;

/** Each word waits on the length of the one before it, like speech. */
export const wordDelay = (previous: string) => 137 + 23 * previous.length;
