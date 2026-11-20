// node tests/run.mjs : labelled-sample precision/recall + structural checks.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze, RULES, SOURCES, THRESHOLDS } from '../engine.js';
import { SAMPLES } from './samples.mjs';

const root = new URL('../', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');

// 1. every rule cites existing sources and has both languages
const ids = new Set();
for (const r of RULES) {
  assert.ok(!ids.has(r.id), `duplicate rule ${r.id}`); ids.add(r.id);
  assert.ok(r.sources.length > 0, `${r.id} has no source`);
  for (const s of r.sources) assert.ok(SOURCES[s], `${r.id} cites unknown source ${s}`);
  for (const l of ['de', 'en']) assert.ok(r[l]?.label && r[l]?.why, `${r.id} missing ${l} text`);
  assert.ok(r.patterns || r.find, `${r.id} has no matcher`);
}

// 2. no network code in shipped files, CSP blocks connections
for (const f of ['engine.js', 'app.js', 'index.html']) {
  const src = read(f);
  assert.ok(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b/.test(src), `${f} contains network API`);
}
const html = read('index.html');
assert.match(html, /connect-src 'none'/, 'CSP must set connect-src none');
assert.ok(!/<script[^>]+src=["']https?:/i.test(html) && !/<link[^>]+href=["']https?:[^>]+stylesheet/i.test(html), 'no external scripts/styles');

// 3. labelled samples
assert.ok(SAMPLES.length >= 30, 'need >= 30 samples');
let tp = 0, fp = 0, fn = 0, tn = 0;
for (const s of SAMPLES) {
  const r = analyze(s.text);
  const flagged = r.score >= THRESHOLDS.medium;
  if (flagged && s.scam) tp++; else if (flagged) fp++; else if (s.scam) fn++; else tn++;
  if (flagged !== s.scam) console.log(`${s.scam ? 'MISSED' : 'FALSE ALARM'} (score ${r.score}: ${r.hits.map((h) => h.rule.id).join(', ') || '-'}): ${s.text.slice(0, 90)}`);
}
const precision = tp / (tp + fp), recall = tp / (tp + fn);
console.log(`samples ${SAMPLES.length} | tp ${tp} fp ${fp} fn ${fn} tn ${tn}`);
console.log(`precision ${precision.toFixed(2)} | recall ${recall.toFixed(2)} | rules ${RULES.length}`);
assert.ok(precision >= 0.9 && recall >= 0.9, 'precision and recall must be >= 0.9 on synthetic samples');

// 4. sentence mapping + empty input
const r = analyze('Alles gut. Bitte per Western Union zahlen.');
assert.deepEqual(r.sentences.map((s) => s.ruleIds.length > 0), [false, true]);
assert.equal(analyze('').level, 'none');
console.log('ok');
