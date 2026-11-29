// Nightmoor's Last Lamp hand-in: copies the offline game and optional screenshots to
// /output (or MAKEFUN_OUTPUT_DIR), then writes the deterministic dossier.json summary.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
const shots = join(here, 'screenshots');
if (existsSync(shots)) cpSync(shots, join(out, 'screenshots'), { recursive: true });
const caps: DossierCaps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 };
function compactRefusal(err: DossierError): void {
  const lines = [err.message];
  if (existsSync(shots)) for (const name of readdirSync(shots)) { const p = join(shots, name), n = statSync(p).size; if (n > 262144) lines.push(`screenshots/${name}: ${n} bytes over 262144`); }
  const walk = (dir: string, rel = ''): void => { for (const name of readdirSync(dir)) { const p = join(dir, name), r = rel ? `${rel}/${name}` : name, st = statSync(p); if (st.isDirectory()) walk(p, r); else if (st.size > 1048576) lines.push(`game/${r}: ${st.size} bytes over 1048576`); } };
  if (existsSync(join(out, 'game'))) walk(join(out, 'game'));
  console.error(lines.join('\n'));
  process.exitCode = 1;
}
try { writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps)); } catch (err) { if (!(err instanceof DossierError)) throw err; compactRefusal(err); }
