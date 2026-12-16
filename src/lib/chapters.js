// Chapter-by-chapter progress inside a day. A day counts as read (players/<uid>.done) only once all
// of its chapters are checked; until then the checked chapters live in a separate map,
// { [day]: [chapter index within the day, ...] }, so finishing a day still works exactly as before.
import { PLAN, CHAPTERS, DAYS } from "./data.js";

// The chapters of one day: [{ i, b, c, label }], e.g. label "Mark 3" or "Jude".
export function dayChapters(day) {
  const p = PLAN[day - 1];
  return CHAPTERS.slice(p.from, p.to).map((c, i) => ({
    i,
    b: c.b,
    c: c.c,
    label: c.one ? c.b : `${c.b} ${c.c}`
  }));
}

// Keeps only valid days and chapter indexes, sorted and without repeats.
export function normPartial(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") {
    return out;
  }
  for (const [k, v] of Object.entries(raw)) {
    const day = +k;
    if (!Number.isInteger(day) || day < 1 || day > DAYS || !Array.isArray(v)) {
      continue;
    }
    const count = PLAN[day - 1].count;
    const list = [...new Set(v.filter(i => Number.isInteger(i) && i >= 0 && i < count))].sort(
      (a, b) => a - b
    );
    if (list.length && list.length < count) {
      out[day] = list;
    }
  }
  return out;
}

// Which chapters of a day are checked: all of them once the day is read.
export function chaptersRead(day, done, partial) {
  if (done && done[day]) {
    return new Set(dayChapters(day).map(c => c.i));
  }
  return new Set((partial && partial[day]) || []);
}

// Check or uncheck one chapter. Returns the new partial map, and whether the day just became fully
// read (complete) or a read day was reopened by unchecking one of its chapters (reopen).
export function toggleChapter(day, ci, done, partial) {
  const count = PLAN[day - 1].count;
  const next = { ...(partial || {}) };
  const read = chaptersRead(day, done, partial);
  const reopen = !!(done && done[day]) && read.has(ci);
  if (read.has(ci)) {
    read.delete(ci);
  } else {
    read.add(ci);
  }
  const complete = !(done && done[day]) && read.size === count;
  if (complete || read.size === 0) {
    delete next[day];
  } else {
    next[day] = [...read].sort((a, b) => a - b);
  }
  return { partial: next, complete, reopen };
}
