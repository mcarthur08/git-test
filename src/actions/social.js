// Emoji reactions and Victory Moment discussion replies (shared group only).
import { getState, setState } from "@/store.js";
import { REACTIONS, myReaction } from "@/lib/reactions.js";
import { toast } from "./ui.js";

// One reaction per friend, showing for 24 hours. Tapping your live reaction again takes it back;
// tapping another emoji swaps it without restarting the 24 hours. After that you can react again.
export async function react(to, kind) {
  const s = getState();
  if (s.mode !== "shared" || !s.uid || !(kind in REACTIONS)) {
    return;
  }
  const id = `${to}_${s.uid}`;
  const mine = myReaction(s.cheers, to, s.uid);
  const who = ((s.players[to] || {}).alias || "them").split(" ")[0];
  setState({ reactFor: null });
  try {
    if (mine && mine.kind === kind) {
      await s.db.doc("cheers/" + id).delete();
      toast("Reaction removed");
    } else {
      const at = mine ? mine.at : new Date().toISOString();
      await s.db.doc("cheers/" + id).set({ to, from: s.uid, kind, at });
      toast(`${REACTIONS[kind]} Sent to ${who}`);
    }
  } catch (e) {
    toast(
      e && e.code === "permission-denied"
        ? "Reactions need the latest security rules (ask your leader)"
        : "Couldn't send that. Try again."
    );
  }
}

// Resolves true when the reply was posted, so the caller can clear its box.
export async function postReply(week, raw) {
  const text = (raw || "").trim().slice(0, 280);
  if (!text) {
    toast("Write something first");
    return false;
  }
  const s = getState();
  try {
    await s.db.collection("replies").add({ week, uid: s.uid, text, at: new Date().toISOString() });
    setState(st => ({ openDisc: { ...st.openDisc, [week]: true } }));
    toast("Posted");
    return true;
  } catch (e) {
    toast(
      e && e.code === "permission-denied"
        ? "Replies need the latest security rules (ask your leader)"
        : "Couldn't post. Try again."
    );
    return false;
  }
}

export async function deleteReply(id) {
  try {
    await getState()
      .db.doc("replies/" + id)
      .delete();
    toast("Reply removed");
  } catch {
    toast("Couldn't remove that reply");
  }
}
