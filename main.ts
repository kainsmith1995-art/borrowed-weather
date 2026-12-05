import { mkdir, writeFile } from "node:fs/promises";

const pitch = [
  "Name: Borrowed Weather",
  "Hook: You are a tiny weather broker who wins a neighborhood's trust by trading tomorrow's rain for today's impossible errands.",
  "Core loop: In 30 seconds, read three quirky requests, spend one forecast token to alter a street's weather, then sprint a parcel through the resulting puddles, wind or sun before the clock snaps shut.",
  "Why replay: Each run shuffles neighborhoods, request personalities and weather side effects; remembered favors unlock new trades, while your last route becomes a rival ghost you can outsmart."
].join("\n");

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", pitch, "utf8");
