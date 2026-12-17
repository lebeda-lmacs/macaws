// Read-only inventory of the supplied media and its legacy source references.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const reportDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(reportDir, '..');
const legacy = process.argv[2] || 'D:/OLD MACAWS/WEBSITE';
const media = /\.(png|jpe?g|gif|webp|svg|ico|avif|bmp|mp4|webm|mov|mp3|ogg|wav|pdf|woff2?|ttf|eot|otf)$/i;
const raster = /\.(png|jpe?g|gif|webp|svg|avif|bmp)$/i;
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}
function relative(base, file) { return path.relative(base, file).replaceAll('\\', '/'); }
function hash(file) { return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'); }
const referenceFiles = [...walk(path.join(legacy, 'includes')).filter(f => f.endsWith('.php')), ...fs.readdirSync(legacy).filter(f => /\.(php|css)$/.test(f)).map(f => path.join(legacy, f)), ...walk(path.join(legacy, 'assets/css')).filter(f => f.endsWith('.css'))];
const references = [];
for (const file of referenceFiles) {
  let comment = false;
  fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    const tokens = /<!--|-->|(?:assets\/|videos\/|images\/|downloads\/)[^\s'"<>);]+/g;
    for (const match of line.matchAll(tokens)) {
      if (match[0] === '<!--') { comment = true; continue; }
      if (match[0] === '-->') { comment = false; continue; }
      const asset = match[0].split(/[?#]/)[0];
      if (media.test(asset)) references.push({ file: relative(legacy, file), line: i + 1, asset, commented: comment });
    }
  });
}
(async () => {
  const inventory = [];
  for (const folder of ['assets', 'public']) {
    for (const file of walk(path.join(root, folder)).filter(f => media.test(f))) {
      const name = relative(root, file);
      const original = name.startsWith('assets/') ? path.join(legacy, name) : null;
      let dimensions = null;
      if (raster.test(file) && !file.replaceAll('\\', '/').includes('/fonts/') && !file.replaceAll('\\', '/').includes('/webfonts/')) {
        try { const m = await sharp(file, { limitInputPixels: false }).metadata(); dimensions = { width: m.width, height: m.height, format: m.format }; }
        catch (error) { dimensions = { error: error.message }; }
      }
      const sha256 = hash(file);
      inventory.push({ path: name, bytes: fs.statSync(file).size, sha256, dimensions, legacyByteMatch: original && fs.existsSync(original) ? sha256 === hash(original) : null, references: references.filter(r => r.asset === name) });
    }
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/remaining/assets.json')));
  const manifestMatches = Object.entries(manifest).map(([asset, entry]) => {
    const found = inventory.find(i => i.path === asset);
    return { asset, placeholder: entry.placeholder, expected: { width: entry.width, height: entry.height }, actual: found?.dimensions, legacyByteMatch: found?.legacyByteMatch, references: references.filter(r => r.asset === asset), available: !!found };
  });
  const missingLegacyReferences = [...new Set(references.filter(r => !r.commented && !fs.existsSync(path.join(legacy, r.asset))).map(r => r.asset))];
  fs.writeFileSync(path.join(reportDir, 'asset-inventory.json'), JSON.stringify({ inventory, manifestMatches, missingLegacyReferences, references }, null, 2) + '\n');
  console.log(JSON.stringify({ mediaFiles: inventory.length, originalFiles: inventory.filter(i => i.path.startsWith('assets/')).length, manifest: manifestMatches.length, missing: manifestMatches.filter(m => !m.available), dimensionDifferences: manifestMatches.filter(m => m.actual && (m.actual.width !== m.expected.width || m.actual.height !== m.expected.height)), byteDifferences: inventory.filter(i => i.legacyByteMatch === false), missingLegacyReferences }, null, 2));
})();
