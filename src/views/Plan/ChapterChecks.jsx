import { useStore } from "@/store.js";
import { dayChapters, chaptersRead } from "@/lib/chapters.js";
import { Icon } from "@/components/ui/Icon.jsx";
import { checkChapter } from "@/actions";

// One checkbox per chapter of a day. Checking the last one completes the day.
export default function ChapterChecks({ day }) {
  const { me, partial, readOnly } = useStore();
  const read = chaptersRead(day, me.done, partial);
  return (
    <div className="chk-list" role="group" aria-label={`Chapters for Day ${day}`}>
      {dayChapters(day).map(c => {
        const on = read.has(c.i);
        return (
          <button
            key={c.i}
            className={"chk" + (on ? " on" : "")}
            role="checkbox"
            aria-checked={on}
            disabled={readOnly}
            onClick={e => checkChapter(day, c.i, e.currentTarget)}
          >
            <span className="chk-box" aria-hidden="true">
              {on ? <Icon k="check" /> : null}
            </span>
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
