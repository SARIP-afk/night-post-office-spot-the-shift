// Hand-in program for The Night Post Office deep atlas (Node 22, stdlib only).
//
// The grader runs this file with no arguments. It copies the static game and
// its four screenshots into the output directory and writes dossier.json
// there with the kit's buildDossier helper. When MAKEFUN_OUTPUT_DIR is set
// it stands in for /output, which is how the entry is verified locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The game itself: eighteen chapters of static HTML, CSS and canvas code.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });

// Screenshots of the game mid-hunt; the first by name is the cover.
const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
const localShots = join(repoRoot, 'screenshots');
if (existsSync(localShots)) {
  cpSync(localShots, shotsDir, { recursive: true });
}

// Dossier caps from the competition kit: text budget, four screenshots of at
// most 256 KiB each, and the game file/byte ceilings.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
console.log(`deep atlas handed in: game, screenshots and dossier.json in ${outputDir}`);
