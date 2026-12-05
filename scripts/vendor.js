// Copies the offline libraries (Excel / PDF / OCR readers) next to the pages so the app works with no internet.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'app', 'vendor');
const nm = p => path.join(root, 'node_modules', p);
function copy(src, dst) {
  if (!fs.existsSync(src)) { console.warn('MISSING', src); return false; }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst); return true;
}
fs.rmSync(out, { recursive: true, force: true });
copy(nm('xlsx/dist/xlsx.full.min.js'), path.join(out, 'xlsx.full.min.js'));
copy(nm('pdfjs-dist/build/pdf.min.js'), path.join(out, 'pdf.min.js'));
copy(nm('pdfjs-dist/build/pdf.worker.min.js'), path.join(out, 'pdf.worker.min.js'));
copy(nm('tesseract.js/dist/tesseract.min.js'), path.join(out, 'tesseract', 'tesseract.min.js'));
copy(nm('tesseract.js/dist/worker.min.js'), path.join(out, 'tesseract', 'worker.min.js'));
const core = nm('tesseract.js-core');
if (fs.existsSync(core)) fs.readdirSync(core).filter(f => /^tesseract-core.*\.(js|wasm)$/.test(f)).forEach(f => copy(path.join(core, f), path.join(out, 'tesseract', f)));
else console.warn('MISSING tesseract.js-core');
const eng = nm('@tesseract.js-data/eng');
let done = false;
if (fs.existsSync(eng)) for (const d of fs.readdirSync(eng)) {
  const f = path.join(eng, d, 'eng.traineddata.gz');
  if (fs.existsSync(f)) { copy(f, path.join(out, 'tessdata', 'eng.traineddata.gz')); done = true; break; }
}
if (!done) console.warn('MISSING eng.traineddata.gz');
console.log('vendor files ready');
