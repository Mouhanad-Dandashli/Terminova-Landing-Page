/**
 * The Process section's terminal walkthrough. Terminal content is code —
 * it stays English/LTR in both locales, like a real shell.
 * Each step maps 1:1 to process.steps in the message files.
 */
export type TerminalLine =
  | { kind: "command"; text: string }
  | { kind: "output"; text: string };

export const TERMINAL_SCRIPT: TerminalLine[][] = [
  [
    { kind: "command", text: 'terminova init "your-vision"' },
    { kind: "output", text: "✓ brief mapped — goals, users, constraints" },
  ],
  [
    { kind: "command", text: "terminova design --prototype" },
    { kind: "output", text: "✓ architecture validated, interfaces approved" },
  ],
  [
    { kind: "command", text: "terminova build --iterate" },
    { kind: "output", text: "✓ sprint demo shipped to staging" },
  ],
  [
    { kind: "command", text: "terminova ship --production" },
    { kind: "output", text: "✓ live — monitoring & support enabled" },
  ],
];
