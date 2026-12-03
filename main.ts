import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I held on at one percent through your license photo, two wrong forms, and ticket B-214; I died, the only one in the DMV line who got to leave.";

// The laptop held on through the whole wedding; the dance floor was the last straw.
// One breath, one excuse, punchline last.
// Escalation: call, wedding photos, playlist, then the intervention.
// Final lane: one concrete incident, deadpan escape, punchline last.
// Escalation added: photo, wrong forms, ticket, then the escape.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error("excuse must be 1-200 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
