import { useState } from "react";

const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];

export default function HabitTracker({
  habits,
  onAddHabit,
  onToggleHabitDay,
  onDeleteHabit,
}) {
  const [title, setTitle] = useState("");
  const todayIdx = (new Date().getDay() + 6) % 7;

  const doneToday = habits.filter((h) => h.week[todayIdx]).length;
  const pct = habits.length === 0 ? 0 : Math.round((doneToday / habits.length) * 100);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddHabit(trimmed);
    setTitle("");
  };

  return (
    <section className="page-section">
      <div className="card">
        <div className="card-head">
          <h3>Add a Daily Habit</h3>
          <span className="badge-soft">Build Consistency</span>
        </div>
        <form className="habit-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g., Read 20 pages, Drink 2L water, Revise flashcards"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">
            + Add Habit
          </button>
        </form>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Weekly Habit Progress</h3>
          <span className="badge-soft">{pct}% Today</span>
        </div>
        <div className="habits-list">
          {habits.map((habit) => (
            <div key={habit.id} className="habit-row">
              <label className="habit-left">
                <input
                  type="checkbox"
                  checked={habit.week[todayIdx]}
                  onChange={() => onToggleHabitDay(habit.id, todayIdx)}
                />
                <span>{habit.title}</span>
              </label>

              <div className="habit-week-dots">
                {habit.week.map((checked, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`day-pill ${checked ? "done" : ""}`}
                    title="Toggle day"
                    onClick={() => onToggleHabitDay(habit.id, idx)}
                  >
                    {DAY_LETTERS[idx]}
                  </button>
                ))}
                <button
                  type="button"
                  className="delete-icon-btn"
                  onClick={() => onDeleteHabit(habit.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
