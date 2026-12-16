import { useStore } from "@/store.js";
import { REACTIONS, reactionsFor } from "@/lib/reactions.js";
import { setTab } from "@/actions";

// Who reacted to you in the last 24 hours (shared group only).
export default function ReactionsReceivedCard() {
  const { mode, me, cheers, players } = useStore();
  if (mode !== "shared" || !me) {
    return null;
  }
  const recv = reactionsFor(cheers, me.id).filter(r => players[r.from]);
  if (!recv.length) {
    return null;
  }
  const names = recv
    .slice(0, 4)
    .map(r => `${REACTIONS[r.kind]} ${players[r.from].alias.split(" ")[0]}`)
    .join(", ");
  return (
    <section className="card cheer-card">
      <p>
        <b>{names}</b>
        {recv.length > 4 ? ` and ${recv.length - 4} more` : ""} reacted to you today. Keep going!
      </p>
      <button className="btn sm" onClick={() => setTab("group")}>
        React to someone
      </button>
    </section>
  );
}
