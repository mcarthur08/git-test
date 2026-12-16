import { describe, it, expect } from "vitest";
import { PLAN } from "./data.js";
import { dayChapters, normPartial, chaptersRead, toggleChapter } from "./chapters.js";

const threeDay = PLAN.find(p => p.count === 3).day;
const fourDay = PLAN.find(p => p.count === 4).day;

describe("dayChapters", () => {
  it("lists every chapter of a day with a readable label", () => {
    const ch = dayChapters(1);
    expect(ch.length).toBe(PLAN[0].count);
    expect(ch[0]).toMatchObject({ i: 0, b: "Matthew", c: 1, label: "Matthew 1" });
  });
  it("labels one-chapter books by name only", () => {
    const day = PLAN.find(p => dayChapters(p.day).some(c => c.b === "Jude")).day;
    expect(dayChapters(day).map(c => c.label)).toContain("Jude");
  });
  it("covers all 260 chapters across the 70 days", () => {
    expect(PLAN.reduce((n, p) => n + dayChapters(p.day).length, 0)).toBe(260);
  });
});

describe("normPartial", () => {
  it("drops bad days, bad indexes and repeats", () => {
    expect(normPartial({ [fourDay]: [2, 0, 2, 9, -1, "x"], 0: [1], 71: [1], abc: [1] })).toEqual({
      [fourDay]: [0, 2]
    });
  });
  it("drops empty and complete days", () => {
    expect(normPartial({ [threeDay]: [0, 1, 2], [fourDay]: [] })).toEqual({});
  });
  it("handles junk", () => {
    expect(normPartial(null)).toEqual({});
    expect(normPartial("x")).toEqual({});
  });
});

describe("toggleChapter", () => {
  it("checks chapters one at a time and completes the day on the last one", () => {
    let partial = {};
    let r = toggleChapter(threeDay, 0, {}, partial);
    expect(r).toMatchObject({ complete: false, reopen: false, partial: { [threeDay]: [0] } });
    r = toggleChapter(threeDay, 2, {}, r.partial);
    expect(r.partial[threeDay]).toEqual([0, 2]);
    r = toggleChapter(threeDay, 1, {}, r.partial);
    expect(r.complete).toBe(true);
    expect(r.partial[threeDay]).toBeUndefined();
  });
  it("unchecks a chapter of an unfinished day", () => {
    const r = toggleChapter(fourDay, 1, {}, { [fourDay]: [0, 1] });
    expect(r).toMatchObject({ complete: false, reopen: false, partial: { [fourDay]: [0] } });
    const r2 = toggleChapter(fourDay, 0, {}, r.partial);
    expect(r2.partial).toEqual({});
  });
  it("reopens a read day when one of its chapters is unchecked, keeping the others", () => {
    const done = { [fourDay]: "2026-12-01" };
    const r = toggleChapter(fourDay, 2, done, {});
    expect(r.reopen).toBe(true);
    expect(r.complete).toBe(false);
    expect(r.partial[fourDay]).toEqual([0, 1, 3]);
  });
  it("treats every chapter of a read day as checked", () => {
    expect(chaptersRead(fourDay, { [fourDay]: "x" }, {}).size).toBe(4);
    expect(chaptersRead(fourDay, {}, { [fourDay]: [1] })).toEqual(new Set([1]));
  });
  it("leaves other days alone", () => {
    const r = toggleChapter(fourDay, 0, {}, { [threeDay]: [1] });
    expect(r.partial[threeDay]).toEqual([1]);
  });
});
