import { useState } from "react";
import { useStore } from "@/store.js";
import { SECTIONS, VICTORIES } from "@/lib/data.js";
import { lsGet, lsSet } from "@/lib/util.js";
import { stats, planDay } from "@/lib/player.js";
import DayDetail from "./DayDetail.jsx";
import WeekRow from "./WeekRow.jsx";
import DayList from "./DayList.jsx";

// The 70-day plan: a list of every day's chapters to check off one by one (the default), or the
// calendar of day tiles with the selected day's details above them.
export default function Plan() {
  const { me, config, sel } = useStore();
  const [view, setView] = useState(() =>
    lsGet("nt70.planView") === "calendar" ? "calendar" : "list"
  );
  const pick = v => {
    setView(v);
    lsSet("nt70.planView", v);
  };
  const s = stats(me);
  const pd = planDay(config);
  return (
    <>
      {view === "calendar" && sel ? <DayDetail day={sel} /> : null}
      <section className="card stack">
        <div className="row between">
          <h2>The 70-day plan</h2>
          <span className="small muted">
            {s.n}/70 days · {s.chapters}/260 chapters
          </span>
        </div>
        <div className="row between">
          <div className="seg" role="group" aria-label="Plan view">
            <button aria-pressed={view === "list"} onClick={() => pick("list")}>
              List
            </button>
            <button aria-pressed={view === "calendar"} onClick={() => pick("calendar")}>
              Calendar
            </button>
          </div>
        </div>
        {view === "list" ? (
          <>
            <p className="small muted">
              Tick each chapter as you read it, in the app or in your own Bible. A day is done once
              all its chapters are ticked.
            </p>
            <DayList today={pd} />
          </>
        ) : (
          <>
            <div className="legend">
              {Object.entries(SECTIONS).map(([k, l]) => (
                <span key={k} className={`chip sec sec-${k}`}>
                  {l}
                </span>
              ))}
            </div>
            <p className="small muted">
              Tap any day to see its chapters and tick them off. The gold ring is today; a gold dot
              marks a Victory Moment.
            </p>
            <div>
              {VICTORIES.map((v, w) => (
                <WeekRow key={w} week={w} victory={v} s={s} today={pd} selected={sel} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
