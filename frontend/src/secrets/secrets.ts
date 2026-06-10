/** The discoverable easter eggs, tracked by the secrets system. */

export interface Secret {
  id: string;
  label: string;
  hint: string;
}

export const SECRETS: Secret[] = [
  { id: "palette", label: "Command palette", hint: "Press ⌘K (or /) anywhere" },
  {
    id: "top-secret",
    label: "Classified files",
    hint: "Find the page that isn’t in the nav",
  },
  { id: "konami", label: "The old code", hint: "↑ ↑ ↓ ↓ ← → ← → B A" },
  {
    id: "void",
    label: "Into the void",
    hint: "Visit a page that doesn’t exist",
  },
  {
    id: "sudo",
    label: "sudo hire-me",
    hint: "Run it from the command palette",
  },
];

export const TOTAL = SECRETS.length;
export const STORAGE_KEY = "mh.portfolio.secrets";
