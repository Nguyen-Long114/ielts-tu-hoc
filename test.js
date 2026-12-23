import assert from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import { days, exams, examWords, packs, grade, dueAfter, isRight, merge } from './logic.js';

assert.equal(days.length, 20);
const seen = new Set();
days.forEach((d, i) => {
  const at = `ngày ${i + 1}`;
  assert.equal(d.words.length, 10, at);
  for (const w of d.words) {
    assert(w.en && w.vi && w.ex, `${at}: ${w.en}`);
    assert(!seen.has(w.en), `trùng từ ${w.en}`);
    seen.add(w.en);
  }
  for (const q of [...d.g.q, ...(d.s.q || [])]) {
    assert.equal(q.length, 3, `${at}: ${q[0]}`);
    const a = q[1];
    if (Array.isArray(a)) assert(a.length === 3 && new Set(a).size === 3, q[0]);
    else assert(/^=.+/.test(a) || 'TFN'.includes(a), q[0]);
  }
  if ('WS'.includes(d.s.k)) assert(d.s.sample.split(/\s+/).length >= d.s.min, `${at}: bài mẫu quá ngắn`);
  else assert.equal(d.s.q.length, 5, at);
});

assert(new Set([...days.flatMap((d) => d.words), ...examWords, ...packs.flatMap((p) => p.words)].map((w) => w.en.toLowerCase())).size >= 6000);
assert.equal(new Set(packs.map((p) => p.id)).size, packs.length, 'trùng id nhóm');
assert.equal(packs.find((p) => p.id === 0).t, 'Tính cách'); // id cũ phải giữ nguyên
for (const p of packs) {
  assert.equal(p.words.length, 20, p.t);
  assert.equal(new Set(p.words.map((w) => w.vi)).size, 20, `${p.t}: hai từ trùng nghĩa`);
}
for (const w of [...examWords, ...packs.flatMap((p) => p.words)]) { assert(w.en && w.vi && w.ex, w.en); assert(!seen.has(w.en), `trùng từ ${w.en}`); seen.add(w.en); }
for (const e of exams) {
  if (!e.q) { assert(e.sample.split(/\s+/).length >= e.min, `${e.id}: bài mẫu quá ngắn`); continue; }
  assert.equal(e.q.length, e.k === 'R' ? 13 : 10, e.id);
  if (e.k === 'R') assert(e.p.split(/\s+/).length >= 650, `${e.id}: ${e.p.split(/\s+/).length} từ`);
  const source = (e.p || e.s.map((l) => l[1]).join(' ')).toLowerCase();
  for (const [q, a, why, options] of e.q) {
    assert(why, q);
    if (options) assert(options.some((o) => `@${o[0]}` === a), q);
    else if (Array.isArray(a)) assert(new Set(a).size === 4, q);
    // Đáp án điền từ phải có nguyên văn trong bài (ít nhất một cách viết).
    else if (a[0] === '=' && !/^=0/.test(a)) assert(a.slice(1).split('|').some((x) => source.includes(x)), `${e.id}: ${q}`);
  }
}
assert(isRight('@iii', 'iii') && !isRight('@iii', 'ii'));

const now = new Date(2026, 0, 31, 22).getTime();
assert.equal(dueAfter(1, now), new Date(2026, 1, 1).getTime());
assert.equal(grade({ box: 3 }, true, now).box, 4);
assert.equal(grade({ box: 6 }, true, now).box, 6);
assert(grade({ box: 5 }, false, now).due <= now);

assert(isRight("=don't|do not", 'Don’t '));
assert(isRight('=20|twenty', '£20'));
assert(isRight('=2:40|2.40', '2:40.'));
assert(!isRight('=20', '200'));
assert(!isRight('=went', ''));

assert.deepEqual(merge({ a: { t: 2 }, b: { t: 1 } }, { a: { t: 1 }, b: { t: 3 }, c: { t: 1 } }), { a: { t: 2 }, b: { t: 3 }, c: { t: 1 } });
// Thiếu tệp nào trong sw.js thì mất mạng là web không mở được.
const offline = readFileSync('sw.js', 'utf8');
for (const f of readdirSync('.').filter((x) => /\.(js|css|html|png|json)$/.test(x) && !['test.js', 'sw.js'].includes(x))) assert(offline.includes(`'${f}'`), `sw.js thiếu ${f}`);
console.log('Tất cả đều đạt');
