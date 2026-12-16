import { useEffect } from "react";
import { useStore } from "@/store.js";
import { PLAN, VICTORIES } from "@/lib/data.js";
import { parseISO, fmtDate } from "@/lib/util.js";
import { dayDate, fmtQuiz } from "@/lib/player.js";
import { chaptersRead } from "@/lib/chapters.js";
import { Icon } from "@/components/ui/Icon.jsx";
import { openReader, startQuiz, toggleDay } from "@/actions";
import ChapterChecks from "./ChapterChecks.jsx";

function DayRow({ p, isToday, start }) {
  const { me, partial, readOnly } = useStore();
  const done = !!me.done[p.day];
  const n = chaptersRead(p.day, me.done, partial).size;
  const q = (me.quiz || {})[p.day];
  return (
    <li id={`pday-${p.day}`} className={"pday" + (done ? " done" : "") + (isToday ? " today" : "")}>
      <div className="pday-head">
        <b>Day {p.day}</b>
        {start ? <span className="small muted">{fmtDate(dayDate(start, p.day))}</span> : null}
        {isToday ? <span className="chip soft">Today</span> : null}
        <span className={"pday-count" + (done ? " ok" : "")}>
          {done ? (
            <>
              <Icon k="check" /> Read
            </>
          ) : (
            `${n}/${p.count}`
          )}
        </span>
      </div>
      <ChapterChecks day={p.day} />
      <div className="pday-acts">
        <button className="linkish" onClick={() => openReader(p.day, "plan")}>
          <Icon k="book" /> Read in the app
        </button>
        {!done && !readOnly ? (
          <button className="linkish" onClick={e => toggleDay(p.day, e.currentTarget)}>
            Mark all read
          </button>
        ) : null}
        {done ? (
          <button className="linkish" onClick={() => startQuiz(p.day)}>
            <Icon k="target" /> {q !== undefined ? `Quiz ${fmtQuiz(q)}` : "Quiz"}
          </button>
        ) : null}
      </div>
    </li>
  );
}

// Every day, week by week, with each chapter checkable. Opens scrolled to today.
export default function DayList({ today }) {
  const config = useStore(s => s.config);
  const start = parseISO(config.start);
  const focus = today && today >= 1 ? Math.min(today, PLAN.length) : 1;
  useEffect(() => {
    const el = document.getElementById(`pday-${focus}`);
    if (el && focus > 1) {
      el.scrollIntoView({ block: "center" });
    }
  }, []); // once, when the list opens
  return (
    <div className="pweeks">
      {VICTORIES.map((v, w) => (
        <section key={w} className="pweek">
          <div className="week-head">
            <h3>Week {w + 1}</h3>
            <span className="small muted">Victory: {v.title}</span>
          </div>
          <ul className="pdays">
            {PLAN.slice(w * 7, w * 7 + 7).map(p => (
              <DayRow key={p.day} p={p} isToday={today === p.day} start={start} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
