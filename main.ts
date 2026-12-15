// Hands in The Forger of Wenwick (Node 22, standard library only). The game is game/: plain
// static files a browser opens offline. This program copies game/ and screenshots/ to the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes
// dossier.json with the kit's own buildDossier, so the judge sees exactly these files.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const entryRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The gate's limits, as the rules state them: 160 KiB of source text, 4 shots of 256 KiB at most. */
const gateCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Stop early, with a plain reason, if the entry is missing the page or its screenshots. */
function requireEntryParts(): boolean {
  const missing = ['game/index.html', 'screenshots'].filter((part) => !existsSync(join(entryRoot, part)));
  if (missing.length > 0) console.error(`main.ts: the entry is missing ${missing.join(' and ')}`);
  return missing.length === 0;
}

function copyEntryFolders(): void {
  mkdirSync(outputDir, { recursive: true });
  for (const folder of ['game', 'screenshots']) {
    cpSync(join(entryRoot, folder), join(outputDir, folder), { recursive: true });
  }
}

function writeDossier(): void {
  try {
    writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, gateCaps));
  } catch (error) {
    if (!(error instanceof DossierError)) throw error;
    console.error(`main.ts: no dossier.json written: ${error.message}`);
    process.exitCode = 1;
  }
}

if (requireEntryParts()) {
  copyEntryFolders();
  writeDossier();
} else {
  process.exitCode = 1;
}
