import { describe, it, expect } from "vitest";
import {
  REACTIONS,
  REACTION_MS,
  isActive,
  reactionsFor,
  myReaction,
  tally,
  hoursLeft
} from "./reactions.js";

const now = Date.parse("2026-12-16T12:00:00Z");
const ago = h => new Date(now - h * 36e5).toISOString();
const list = [
  { to: "a", from: "b", kind: "pray", at: ago(1) },
  { to: "a", from: "c", kind: "fire", at: ago(23.5) },
  { to: "a", from: "d", kind: "heart", at: ago(25) }, // expired
  { to: "a", from: "a", kind: "party", at: ago(1) }, // to yourself
  { to: "a", from: "e", kind: "wave", at: ago(1) }, // unknown emoji
  { to: "b", from: "a", kind: "clap", at: ago(2) },
  { to: "a", from: "f", kind: "pray", at: ago(3) }
];

describe("reactions", () => {
  it("offers six emojis, including the original two", () => {
    expect(Object.keys(REACTIONS)).toHaveLength(6);
    expect(REACTIONS.pray).toBe("🙏");
    expect(REACTIONS.fire).toBe("🔥");
  });
  it("shows a reaction for 24 hours only", () => {
    expect(isActive({ at: ago(23.9) }, now)).toBe(true);
    expect(isActive({ at: new Date(now - REACTION_MS).toISOString() }, now)).toBe(false);
    expect(isActive({ at: "nope" }, now)).toBe(false);
  });
  it("lists someone's live reactions from others, newest first", () => {
    expect(reactionsFor(list, "a", now).map(r => r.from)).toEqual(["b", "f", "c"]);
  });
  it("finds my live reaction on a friend, ignoring expired ones", () => {
    expect(myReaction(list, "b", "a", now)).toMatchObject({ kind: "clap" });
    expect(myReaction(list, "a", "d", now)).toBeNull();
  });
  it("counts each emoji in a fixed order", () => {
    expect(tally(reactionsFor(list, "a", now))).toEqual([
      { kind: "pray", emoji: "🙏", n: 2 },
      { kind: "fire", emoji: "🔥", n: 1 }
    ]);
  });
  it("says how many hours are left", () => {
    expect(hoursLeft({ at: ago(1) }, now)).toBe(23);
    expect(hoursLeft({ at: ago(23.9) }, now)).toBe(1);
  });
});
