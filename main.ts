// Granite & Grit — Curling entry point (Node 22, standard library only).
// Hands the static game in game/ and its screenshots in screenshots/ to the
// grader: copies both into /output (or MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with the vendored make.fun library, unchanged.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Caps from the competition gate: dossier text, screenshot count/size, and
// the game/ file-count, total-bytes and path-length limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Granite & Grit handed in: game/, screenshots/ and dossier.json written.');
