// node tests/run.mjs : labelled-sample precision/recall + level bands + structural checks.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze, RULES, SOURCES, THRESHOLDS } from '../engine.js';
import { SAMPLES } from './samples.mjs';
import { T, isLang } from '../i18n.js';

const root = new URL('../', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');
const LEVELS = ['none', 'low', 'medium', 'high'];

// 1. every rule cites existing sources and has all three languages
const ids = new Set();
for (const r of RULES) {
  assert.ok(!ids.has(r.id), `duplicate rule ${r.id}`); ids.add(r.id);
  assert.ok(r.sources.length > 0, `${r.id} has no source`);
  for (const s of r.sources) assert.ok(SOURCES[s], `${r.id} cites unknown source ${s}`);
  for (const l of ['de', 'en', 'tr']) assert.ok(r[l]?.label && r[l]?.why, `${r.id} missing ${l} text`);
  for (const n of Object.values(r.notes ?? {})) for (const l of ['de', 'en', 'tr']) assert.ok(n[l], `${r.id} note missing ${l}`);
  assert.ok(r.patterns || r.find, `${r.id} has no matcher`);
}

// 2. UI strings: same keys in every language, none empty, every data-i18n key in index.html exists, lang links present
const keys = Object.keys(T.de).sort();
for (const l of ['en', 'tr']) assert.deepEqual(Object.keys(T[l]).sort(), keys, `${l} UI keys differ from de`);
for (const l of Object.keys(T)) for (const k of keys) assert.ok(T[l][k].trim(), `${l}.${k} empty`);
for (const lv of [...LEVELS, 'unsupported']) assert.ok(keys.includes(lv) && keys.includes(lv + 'Note'), `missing verdict strings for ${lv}`);
const page = read('index.html');
for (const m of page.matchAll(/data-i18n(?:-ph)?="(\w+)"/g)) assert.ok(keys.includes(m[1]), `index.html uses unknown key ${m[1]}`);
for (const l of ['de', 'en', 'tr']) assert.match(page, new RegExp(`<a href="\\?lang=${l}"[^>]*lang="${l}"`), `missing ${l} language link`);

// 3. no network code in shipped files, CSP blocks connections
for (const f of ['engine.js', 'app.js', 'i18n.js', 'index.html']) {
  const src = read(f);
  assert.ok(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b/.test(src), `${f} contains network API`);
}
assert.match(page, /connect-src 'none'/, 'CSP must set connect-src none');
assert.ok(!/<script[^>]+src=["']https?:/i.test(page) && !/<link[^>]+href=["']https?:[^>]+stylesheet/i.test(page), 'no external scripts/styles');

// 4. labelled samples: precision/recall (flag = score >= medium) and level bands (scam >= expect, legit <= expect)
assert.ok(SAMPLES.length >= 30, 'need >= 30 samples');
const inBand = (s, level) => (s.scam ? LEVELS.indexOf(level) >= LEVELS.indexOf(s.expect) : LEVELS.indexOf(level) <= LEVELS.indexOf(s.expect));
function measure(set, quiet = false) {
  let tp = 0, fp = 0, fn = 0, tn = 0;
  const band = {};
  for (const s of set) {
    const r = analyze(s.text);
    const level = r.level === 'unsupported' ? 'none' : r.level;
    const flagged = r.score >= THRESHOLDS.medium;
    if (flagged && s.scam) tp++; else if (flagged) fp++; else if (s.scam) fn++; else tn++;
    const ok = inBand(s, level);
    const b = (band[`${s.scam ? 'scam' : 'legit'} ${s.scam ? '>=' : '<='} ${s.expect}`] ??= [0, 0]);
    b[0] += ok; b[1]++;
    if (!ok && !quiet) console.log(`${s.hard ? '[hard] ' : ''}OUT OF BAND want ${s.scam ? '>=' : '<='}${s.expect} got ${level} (score ${r.score}: ${r.hits.map((h) => h.rule.id).join(', ') || '-'}): ${s.text.slice(0, 80)}`);
  }
  return { n: set.length, tp, fp, fn, tn, precision: tp / (tp + fp), recall: tp / (tp + fn), band };
}
const report = (name, m) => {
  console.log(`${name}: samples ${m.n} | tp ${m.tp} fp ${m.fp} fn ${m.fn} tn ${m.tn} | precision ${m.precision.toFixed(2)} | recall ${m.recall.toFixed(2)}`);
  console.log(`  bands: ${Object.entries(m.band).map(([k, [ok, n]]) => `${k} ${ok}/${n}`).join(' | ')}`);
};
for (const s of SAMPLES) assert.ok(LEVELS.includes(s.expect), `sample without valid expect: ${s.text.slice(0, 40)}`);
const tuned = measure(SAMPLES.filter((s) => !s.hard));
const hard = measure(SAMPLES.filter((s) => s.hard));
const all = measure(SAMPLES, true);
report('tuned', tuned); report('hard (not tuned)', hard); report('all', all);
console.log(`rules ${RULES.length}`);
for (const [k, [ok, n]] of Object.entries(tuned.band)) assert.equal(ok, n, `tuned samples out of band: ${k}`);
assert.ok(all.precision >= 0.9 && all.recall >= 0.9, 'overall precision and recall must be >= 0.9');

// 5. sentence mapping, thousands dots, empty input
const r = analyze('Alles gut. Bitte per Western Union zahlen.');
assert.deepEqual(r.sentences.map((s) => s.ruleIds.length > 0), [false, true]);
assert.equal(analyze('Die Kaution von 1.500 € bitte vorab.').sentences.length, 1, '1.500 is not a sentence end');
assert.equal(analyze('').level, 'none');

// 6. highlights point into the normalised text (NFD, zero-width space, soft hyphen, curly apostrophe)
for (const [input, want] of [
  ['Zahlung per West​ern Union.', 'Western Union'],
  ['Den Schlüssel schicke ich per DHL.', 'Schlüssel schicke ich per DHL'],
  ['Den Schlüs­sel schicke ich per DHL.', 'Schlüssel schicke ich per DHL'],
  ['I can’t show you the flat.', "can't show"],
]) {
  const res = analyze(input);
  const m = res.hits[0]?.matches[0];
  assert.ok(m, `no hit for ${JSON.stringify(input)}`);
  assert.equal(res.text.slice(m.start, m.end), want);
}

// 7. `unless` suppresses a match only in its own sentence
const ids0 = (t) => analyze(t).hits.map((h) => h.rule.id);
assert.deepEqual(ids0('Bitte bringen Sie Ihren Personalausweis mit.'), []);
assert.deepEqual(ids0('Die Miete ist monatlich im Voraus zu zahlen.'), []);
assert.deepEqual(ids0('Ich bin im Ausland und kann am Montag nicht vor Ort sein.'), ['landlord_abroad'], 'abroad beats the scheduling exception');
assert.deepEqual(ids0('Personalausweis bitte vorab per Mail. Bringen Sie den Rest zur Besichtigung mit.'), ['id_copy_early']);

// 8. Turkish text with no hits is "unsupported", not "none"; Turkish with hits keeps its level
assert.equal(analyze('Merhaba, oda hâlâ boş mu? Yarın akşam bakmaya gelebilir miyim? Teşekkürler.').level, 'unsupported');
assert.equal(analyze('Merhaba, şu an yurt dışındayım, ödemeyi Western Union ile yapın.').level, 'medium');

// 9. ?lang= / localStorage values must be real languages, not Object.prototype keys
for (const l of ['de', 'en', 'tr']) assert.ok(isLang(l), `${l} should be valid`);
for (const l of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'valueOf', 'fr', '', null, undefined]) assert.ok(!isLang(l), `${l} must be rejected`);
assert.match(page, /<textarea[^>]+maxlength="20000"/, 'textarea needs maxlength 20000');
// 10. a long unbroken token must not freeze the agency_freemail rule (ReDoS)
for (const input of ['rent'.repeat(5000), 'a'.repeat(20000)]) {
  const t0 = performance.now();
  analyze(input);
  const ms = performance.now() - t0;
  assert.ok(ms < 300, `analyze took ${Math.round(ms)} ms on a ${input.length}-char token`);
}
console.log('ok');
