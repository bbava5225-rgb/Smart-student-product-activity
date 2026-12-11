import BarChart from "./BarChart";
import TaskCard from "./TaskCard";
import { QUOTES } from "../data/defaultData";

export default function Dashboard({
  tasks,
  weeklyHours,
  showQuotes,
  onNavigate,
  onToggleTask,
}) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const totalHours = weeklyHours.reduce((sum, h) => sum + h, 0);

  const circumference = 351.86;
  const offset = circumference - (percent / 100) * circumference;

  const dayIndex = new Date().getDate() % QUOTES.length;
  const upcoming = tasks.filter((t) => !t.completed).slice(0, 4);

  return (
    <section className="page-section">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <span className="pill-tag">Daily Focus</span>
          <h2>Welcome back! Ready to achieve your goals?</h2>
          {showQuotes && <p className="quote-text">{QUOTES[dayIndex]}</p>}
        </div>
        <div className="quick-actions-bar">
          <button type="button" className="quick-btn" onClick={() => onNavigate("planner")}>
            Add Task
          </button>
          <button type="button" className="quick-btn" onClick={() => onNavigate("notes")}>
            Write Note
          </button>
          <button type="button" className="quick-btn" onClick={() => onNavigate("habits")}>
            Check Habits
          </button>
          <button type="button" className="quick-btn" onClick={() => onNavigate("progress")}>
            View Stats
          </button>
        </div>
      </div>

      {/* 4 Pastel KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card pastel-lavender">
          <span className="kpi-label">Total Tasks</span>
          <strong className="kpi-value">{total}</strong>
          <span className="kpi-sub">Planned activities</span>
        </div>
        <div className="kpi-card pastel-blue">
          <span className="kpi-label">Completed Tasks</span>
          <strong className="kpi-value">{completed}</strong>
          <span className="kpi-sub">Great momentum!</span>
        </div>
        <div className="kpi-card pastel-pink">
          <span className="kpi-label">Pending Tasks</span>
          <strong className="kpi-value">{pending}</strong>
          <span className="kpi-sub">Still to finish</span>
        </div>
        <div className="kpi-card pastel-purple">
          <span className="kpi-label">Study Hours</span>
          <strong className="kpi-value">{totalHours.toFixed(1)}h</strong>
          <span className="kpi-sub">Logged this week</span>
        </div>
      </div>

      {/* Charts & Upcoming Grid */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-head">
            <h3>Daily Progress</h3>
            <span className="badge-soft">{percent}% Done</span>
          </div>
          <div className="circular-wrap">
            <svg className="progress-ring" width="140" height="140" viewBox="0 0 140 140">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <circle className="ring-bg" cx="70" cy="70" r="56" />
              <circle
                className="ring-fill"
                cx="70"
                cy="70"
                r="56"
                style={{ strokeDashoffset: offset }}
              />
            </svg>
            <div className="ring-center">
              <strong>{percent}%</strong>
              <span>Completed</span>
            </div>
          </div>
          <div className="linear-track">
            <div className="linear-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Weekly Study Activity</h3>
            <span className="badge-soft">Hours / Day</span>
          </div>
          <BarChart
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
            values={weeklyHours}
            suffix="h"
          />
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div className="card">
        <div className="card-head">
          <h3>Upcoming Tasks</h3>
          <button type="button" className="link-btn" onClick={() => onNavigate("planner")}>
            Open Study Planner &rarr;
          </button>
        </div>
        <div className="upcoming-grid">
          {upcoming.length === 0 ? (
            <p className="muted">All tasks completed! Great job today.</p>
          ) : (
            upcoming.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                allowDelete={false}
                onToggle={onToggleTask}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
