// Emoji reactions on other readers. Each person can leave one reaction on each friend; it shows for
// 24 hours and then disappears, after which they can leave a new one. Stored in cheers/<to>_<from>
// ({ to, from, kind, at }), so earlier 🙏 / 🔥 cheers keep working.
export const REACTIONS = {
  pray: "🙏",
  fire: "🔥",
  clap: "👏",
  heart: "❤️",
  strong: "💪",
  party: "🎉"
};
export const REACTION_LABELS = {
  pray: "Praying for you",
  fire: "On fire",
  clap: "Well done",
  heart: "Love this",
  strong: "Stay strong",
  party: "Celebrate"
};
export const REACTION_MS = 24 * 36e5;

export const isReaction = r =>
  !!r && typeof r.to === "string" && typeof r.from === "string" && r.kind in REACTIONS;

// Still showing: sent less than 24 hours ago.
export const isActive = (r, now = Date.now()) => {
  const t = Date.parse((r && r.at) || "");
  return !isNaN(t) && now - t < REACTION_MS && now - t > -6e4;
};

// Live reactions someone has received from other people, newest first.
export function reactionsFor(list, to, now = Date.now()) {
  return list
    .filter(r => isReaction(r) && r.to === to && r.from !== to && isActive(r, now))
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

// The live reaction one person left on another, if any.
export function myReaction(list, to, from, now = Date.now()) {
  return (
    list.find(r => isReaction(r) && r.to === to && r.from === from && isActive(r, now)) || null
  );
}

// Counts per emoji, in the order of REACTIONS: [{ kind, emoji, n }].
export function tally(rs) {
  const n = {};
  rs.forEach(r => {
    n[r.kind] = (n[r.kind] || 0) + 1;
  });
  return Object.keys(REACTIONS)
    .filter(k => n[k])
    .map(k => ({ kind: k, emoji: REACTIONS[k], n: n[k] }));
}

// Whole hours until a reaction disappears (at least 1 while it is showing).
export const hoursLeft = (r, now = Date.now()) =>
  Math.max(1, Math.ceil((Date.parse(r.at) + REACTION_MS - now) / 36e5));
