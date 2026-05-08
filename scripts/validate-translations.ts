
import fs from 'node:fs';
import path from 'node:path';
const base = path.join(process.cwd(), 'src/i18n/locales');
const en = JSON.parse(fs.readFileSync(path.join(base, 'en.json'), 'utf8'));
const langs = ['zh', 'de'];
let failed = false;
for (const lang of langs) {
  const data = JSON.parse(fs.readFileSync(path.join(base, `${lang}.json`), 'utf8'));
  for (const key of Object.keys(en)) {
    if (!(key in data)) { console.error(`Missing ${lang}: ${key}`); failed = true; }
  }
}
if (failed) process.exit(1);
console.log('Translation keys validated.');
