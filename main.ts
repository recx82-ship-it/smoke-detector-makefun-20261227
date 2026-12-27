import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A smoke detector reviewing dinner like a food critic: the laugh comes
// from the alarm being blamed for noticing the fire, plus a tea-towel
// image every home cook recognises. Revised: the winner now names the
// burnt chicken and garlic bread before the tea-towel punchline, so the
// review reads as a menu of disasters rather than a single complaint.
const LIMIT = 180;

interface Candidate { line: string; voice: number; punch: number }

const candidates: Candidate[] = [
  { line: "One star: dinner was so burnt I screamed through the chicken, the garlic bread, and the chef waving a tea towel at me like I was the problem.", voice: 5, punch: 5 },
  { line: "One star. I announced the chicken was done twenty minutes before the chef did, and somehow I am the dramatic one.", voice: 5, punch: 4 },
  { line: "The toast was cremated, the soup was smoking, and my review is the only honest thing this kitchen produced tonight.", voice: 4, punch: 4 },
  { line: "I have one job and one volume, and this dinner gave me three encores before the plates even reached the table.", voice: 4, punch: 3 },
  { line: "Zero stars for flavour, five for commitment: the chef seasoned the whole flat with smoke and called it atmosphere.", voice: 3, punch: 4 },
];

function score(c: Candidate): number {
  if (c.line.length > LIMIT || !/^[\x20-\x7e]+$/.test(c.line)) return -1000;
  const text = c.line.toLowerCase();
  let s = c.voice * 10 + c.punch * 10;
  if (text.includes("star")) s += 6;
  if (text.includes("tea towel")) s += 5;
  if (text.includes("burnt")) s += 4;
  if (c.line.length >= 120 && c.line.length <= 165) s += 4;
  return s;
}

const winner = [...candidates].sort((a, b) => score(b) - score(a))[0].line;
if (winner.length > LIMIT) throw new Error("winner breaks the gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== winner) throw new Error("read-back mismatch");
console.log(`${readBack.length} chars: ${readBack}`);
