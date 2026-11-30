/** Build-time only. Which asset slots have real files, and whether the music track exists. */
import fs from 'node:fs';
import path from 'node:path';
import { wedding } from '@/content/wedding';

const pub = path.join(process.cwd(), 'public');

/** Generated art lands here (ASSETS.md): `generated/stage/arches.webp` is slot `stage.arches`. */
const SLOT_DIR = 'assets/generated'; // also hard-coded in components/env.tsx (client code can't import this module)

/** Slot ids that have a .webp under public/assets/generated. Slots without a file render their drawn placeholder. */
export function listSlots(): string[] {
  const dir = path.join(pub, SLOT_DIR);
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const scene of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!scene.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(dir, scene.name))) {
      const m = f.match(/^(.+)\.webp$/);
      if (m) out.push(`${scene.name}.${m[1]}`);
    }
  }
  return out;
}

/** The music path if the file exists, so a missing track never causes a 404 or a failed play(). */
export const musicSrc = (): string | undefined =>
  fs.existsSync(path.join(pub, wedding.music.src)) ? wedding.music.src : undefined;
