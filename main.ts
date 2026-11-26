import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Sign on a Haunted Server Room Door
// One sign, in the voice of a tired sysadmin warning the next person
// who opens the door: the ghost has root access, reboots the servers
// at 3am, and pins it on the intern. IT life meets the supernatural.
// The sign is built from its two halves so each half reads cleanly
// on its own line of the printed sheet.
const PARTS = [
  "WARNING: The ghost in this server room has root access. ",
  "It reboots the servers at 3am and blames the intern.",
];
const ENTRY = PARTS.join("");

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
