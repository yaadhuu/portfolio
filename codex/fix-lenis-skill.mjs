// Installs the darkroomengineering/lenis skill, quoting its SKILL.md description so the YAML parses.
// Usage: node codex/fix-lenis-skill.mjs <clone>/skills/lenis .agents/skills/lenis
import fs from 'node:fs';
const [src, dest] = process.argv.slice(2);
fs.mkdirSync(dest, { recursive: true });
fs.cpSync(src, dest, { recursive: true });
const f = dest + '/SKILL.md';
const t = fs.readFileSync(f, 'utf8').replace(/^description: (?!["'>|])(.*)$/m, (_, d) => 'description: ' + JSON.stringify(d.trim()));
fs.writeFileSync(f, t);
