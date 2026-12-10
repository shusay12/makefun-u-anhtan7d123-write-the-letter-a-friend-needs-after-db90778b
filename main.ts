// Write the Letter a Friend Needs After Their First Crypto Mistake
// Writes a single short letter (1-700 chars) to /output/entry.txt.
// Stdlib only, no network calls, deterministic output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const letter = `Hey. I heard about the trade, and I know that feeling — the sick drop in your stomach, refreshing the screen like the numbers might change their mind. I've sat exactly there, at 2 a.m., cold coffee, telling myself I was stupid.

You're not stupid. You were new, and new people make first mistakes. That's what first means.

Here's the one thing I'd keep: decide your exit before you enter. Write it down — the price where you sell, the loss you can live with — while you're calm, so panic never gets to decide for you.

The money's gone, and that hurts. But the lesson stays, and so do you. Come over Sunday. We'll look at it together — no charts, just coffee. You're still in this.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");

// Read-back verification: confirm what landed on disk is exactly the
// letter we intended — same text and same length — before we call it done.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== letter || written.length !== 682) {
  throw new Error(
    `entry.txt verification failed: expected 682 chars, got ${written.length}`,
  );
}
