// Checking off single chapters. The last chapter of a day completes the day exactly like "I read
// this" (rewards included). Partly-read days are saved on the device at once and to
// chapters/<uid> a moment later, a separate document, so a missing rule can never block saving
// reading progress.
import { getState, setState } from "@/store.js";
import { PLAN } from "@/lib/data.js";
import { lsGet, lsSet, todayISO } from "@/lib/util.js";
import { normPartial, toggleChapter, dayChapters } from "@/lib/chapters.js";
import { toast } from "./ui.js";
import { applyDone } from "./progress.jsx";

const key = () => `nt70.chapters.${getState().uid || "local"}`;

let timer = null;
function persist(partial) {
  lsSet(key(), partial);
  clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    const s = getState();
    if (s.mode === "shared" && s.db && s.uid && !s.readOnly) {
      s.db
        .doc("chapters/" + s.uid)
        .set({ days: s.partial, at: new Date().toISOString() })
        .catch(() => {}); // still kept on this device
    }
  }, 1500);
}

export function setPartial(partial) {
  const p = normPartial(partial);
  setState({ partial: p });
  persist(p);
}

export function checkChapter(day, ci, el) {
  const s = getState();
  if (s.readOnly || !s.me) {
    return;
  }
  const r = toggleChapter(day, ci, s.me.done, s.partial);
  setPartial(r.partial);
  const label = dayChapters(day)[ci].label;
  if (r.complete) {
    applyDone(
      { ...s.me.done, [day]: todayISO() },
      el,
      `Day ${day} done · +${PLAN[day - 1].count} chapters`
    );
  } else if (r.reopen) {
    const done = { ...s.me.done };
    delete done[day];
    applyDone(done, null);
    toast(`${label} unchecked · Day ${day} is open again`);
  }
}

// When a whole day is marked unread, forget any half-checked chapters from before.
export function clearDayChapters(day) {
  const p = getState().partial || {};
  if (p[day]) {
    const next = { ...p };
    delete next[day];
    setPartial(next);
  }
}

// Start-up: the device copy first; the account copy (takeRemoteChapters) replaces it when it arrives.
export function loadChapters() {
  setState({ partial: normPartial(lsGet(key())) });
}
export function takeRemoteChapters(data) {
  if (data && typeof data === "object" && !timer) {
    const p = normPartial(data.days);
    setState({ partial: p });
    lsSet(key(), p);
  }
}
