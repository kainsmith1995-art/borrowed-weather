import { mkdir, writeFile } from "node:fs/promises";

const pitch = [
  "Name: Museum of Almosts",
  "Hook: You rescue abandoned inventions by staging one impossible demonstration before their inventor forgets them.",
  "Core loop: In the first 30 seconds, draw three broken prototypes, combine one with a nearby exhibit, then improvise a demo while visitors' reactions reveal which rule you accidentally changed.",
  "Why replay: Prototype quirks, visitor agendas and exhibit layouts remix each run; successful demos permanently alter the museum map, while failed inventions leave clues for a smarter next tour."
].join("\n");

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", pitch, "utf8");
