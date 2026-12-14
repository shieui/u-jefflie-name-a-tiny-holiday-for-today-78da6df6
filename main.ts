import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// A tiny holiday needs a memorable name and a ritual anyone can do today
// with whatever is already in the fridge.
const name = "National Leftover Day";
const ritual = "eating yesterday's best mistake straight from the fridge, standing up";
const spirit = "like a raccoon with standards";

const holiday = `${name}: celebrate by ${ritual}, ${spirit}.`;
if ([...holiday].length > 140) throw new Error("holiday exceeds 140 characters");

const targets = ["/output", "."];
let placed = false;
for (const dir of targets) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, holiday + "\n", "utf8");
    chmodSync(`${dir}/entry.txt`, 0o644);
    placed = true;
    break;
  } catch {
    // next target
  }
}
if (!placed) throw new Error("no writable destination for the holiday");
console.log(`${holiday} (${[...holiday].length}/140)`);
