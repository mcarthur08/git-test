import { setState } from "@/store.js";
import {
  REACTIONS,
  REACTION_LABELS,
  reactionsFor,
  myReaction,
  tally,
  hoursLeft
} from "@/lib/reactions.js";
import { react } from "@/actions";

// What a reader has received in the last 24 hours, e.g. "🙏 2  🔥 1".
export function ReactionTally({ rs }) {
  const t = tally(rs);
  if (!t.length) {
    return null;
  }
  return (
    <span
      className="rx-tally"
      aria-label={t.map(x => `${x.n} ${REACTION_LABELS[x.kind]}`).join(", ")}
    >
      {t.map(x => (
        <span key={x.kind} className="rx-count">
          {x.emoji}
          {x.n > 1 ? <b>{x.n}</b> : null}
        </span>
      ))}
    </span>
  );
}

// The reaction controls on a reader's row: their reactions today, and (on other people) a React
// button that opens the six emojis. Null when there is nothing to show.
export function reactionControls(p, s) {
  if (s.mode !== "shared") {
    return null;
  }
  const recv = reactionsFor(s.cheers, p.id);
  if (s.me && p.id === s.me.id) {
    return recv.length ? <ReactionTally rs={recv} /> : null;
  }
  const mine = myReaction(s.cheers, p.id, s.uid);
  const open = s.reactFor === p.id;
  const first = p.alias.split(" ")[0];
  return (
    <span className="rx">
      <button
        className={"btn sm rx-btn" + (mine ? " on" : "")}
        aria-expanded={open}
        aria-label={mine ? `Change your reaction to ${first}` : `React to ${first}`}
        onClick={() => setState({ reactFor: open ? null : p.id })}
      >
        {mine ? (
          <>
            <span className="rx-mine">{REACTIONS[mine.kind]}</span> Sent · {hoursLeft(mine)}h left
          </>
        ) : (
          <>
            <span aria-hidden="true">🙂</span> React
          </>
        )}
      </button>
      <ReactionTally rs={recv} />
      {open ? (
        <span className="rx-tray" role="group" aria-label={`Reactions for ${first}`}>
          {Object.entries(REACTIONS).map(([k, e]) => {
            const on = !!(mine && mine.kind === k);
            return (
              <button
                key={k}
                className={"rx-pick" + (on ? " on" : "")}
                aria-pressed={on}
                aria-label={`${REACTION_LABELS[k]}${on ? " (tap to take back)" : ""}`}
                title={REACTION_LABELS[k]}
                onClick={() => react(p.id, k)}
              >
                {e}
              </button>
            );
          })}
        </span>
      ) : null}
    </span>
  );
}
