// Phần tính toán thuần, không đụng tới trang web. Chạy thử: node test.js
import d1 from './data1.js';
import d2 from './data2.js';
import sets, { words as examText } from './exam.js';
import starter from './vocab0.js';
import vocab from './vocab.js';
import topics from './vocab2.js';
import academic from './vocab3.js';
import wider from './vocab4.js';
import advanced from './vocab5.js';
import frequent from './vocab6.js';
import academic2 from './vocab7.js';

const parse = (text) => text.trim().split('\n').map((l) => { const [en, vi, ex] = l.split('|'); return { en, vi, ex }; });
export const days = [...d1, ...d2].map((d) => ({ ...d, words: parse(d.v.w) }));
export const examWords = parse(examText);
// [tên chặng, danh sách từ, id của nhóm đầu, nguồn nếu lấy từ nơi khác]. Tiến độ lưu theo id: không đổi id cũ, chặng mới lấy id chưa dùng.
export const stages = [
  ['Khởi động', starter, 50], ['Từ hay gặp nhất', frequent, 500, 'NGSL 1.2'], ['Từ thông dụng', vocab, 0], ['Chủ đề IELTS', topics, 100],
  ['Từ học thuật', academic, 200], ['Từ học thuật thêm', academic2, 600, 'NAWL 1.2'], ['Mở rộng', wider, 300], ['Nâng cao', advanced, 400],
].map(([t, text, id, src]) => ({ t, src, packs: text.trim().split(/^# /m).filter(Boolean).map((p, i) => { const n = p.indexOf('\n'); return { id: id + i, t: p.slice(0, n).trim(), words: parse(p.slice(n)) }; }) }));
export const packs = stages.flatMap((s) => s.packs);
// Câu hỏi của đề: [câu hỏi, đáp án, giải thích, danh sách chọn, hướng dẫn của nhóm]
export const exams = sets.map((e) => (e.groups ? { ...e, q: e.groups.flatMap((g) => g.q.map((x, n) => [...x, g.options, n ? '' : g.do])) } : e));

const GAPS = [0, 1, 3, 7, 14, 30, 60]; // số ngày chờ trước lần ôn kế tiếp

export function dueAfter(box, now = Date.now()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + GAPS[box]);
  return d.getTime();
}

export function grade(card, ok, now = Date.now()) {
  const box = ok ? Math.min((card?.box ?? 0) + 1, GAPS.length - 1) : 0;
  return { box, due: dueAfter(box, now), t: now };
}

export const norm = (s) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?£$]+$|^[£$]+/g, '').replace(/\s+/g, ' ').trim();

export function isRight(answer, given) {
  if (Array.isArray(answer)) return given === answer[0];
  if (answer[0] === '=') return answer.slice(1).split('|').some((a) => norm(a) === norm(given));
  return given === answer.replace(/^@/, '');
}

// Mỗi mục có mốc thời gian t. Hai thiết bị khác nhau thì mục mới hơn thắng.
export function merge(a, b) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b || {})) if (!out[k] || (v?.t ?? 0) > (out[k].t ?? 0)) out[k] = v;
  return out;
}
