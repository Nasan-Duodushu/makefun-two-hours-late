// Two Hours Late — under 25 words, boss-safe, alarm as co-conspirator.
import * as fs from "node:fs";

const parts = [
  "Sorry, my alarm resigned at 7,",
  "my phone joined it in solidarity,",
  "and I just negotiated my own return.",
  "Online in ten, coffee pending.",
];
const msg = parts.join(" ");
if (msg.split(/\s+/).length >= 25) throw new Error("over word limit");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", msg, "utf8");
console.log(msg.split(/\s+/).length, msg);
