import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `7-Day Desk-Break Plan, 4min/day, no equipment
Day1 Mon 10am sit tall: ear-to-shoulder 10s/side x2; shoulder rolls 8+8; look 20ft 20s; box breathe 4-4-4-4 x4.
Day2 Tue 2pm: seated twist holding chair 15s/side x2; chest open hands behind back 15s x2; wrist stretch up/down 10s/side x2; calf raises holding desk x12.
Day3 Wed 11am: chin tuck 5s x6; shoulder-blade squeeze 5s x8; blink 20x, look far 20s; breathe in4 out6 x6.
Day4 Thu 3pm: seated side bend 10s/side x2; forearm stretch 10s/side x2; ankle circles 8 each way; look 20ft 20s; box breathe x3.
Day5 Fri 10:30am: seated cat-cow 8 slow; glute squeeze 5s x10; palms over closed eyes 20s; breathe in4 out6 x5.
Day6 Sat 10am: march in place 60s easy; shoulder rolls 8+8; wrist circles 8 each way; look far 20s; box breathe x4.
Day7 Sun 4pm: ear-to-shoulder 10s/side x2; chin tuck 5s x6; seated twist 15s/side; look far 20s; breathe in4 out6 x6.
Safety: gentle range only, no bouncing; stop if pain/dizzy; skip moves that hurt.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
