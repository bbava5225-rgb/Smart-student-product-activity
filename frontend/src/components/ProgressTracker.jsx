import BarChart from "./BarChart";

export default function ProgressTracker({ tasks, weeklyHours }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);
  const weeklyTotal = weeklyHours.reduce((a, b) => a + b, 0);
  const monthlyEstimate = weeklyTotal * 3.5;

  return (
    <section className="page-section">
      <div className="kpi-grid">
        <div className="kpi-card pastel-lavender">
          <span className="kpi-label">Completion Rate</span>
          <strong className="kpi-value">{rate}%</strong>
          <span className="kpi-sub">Tasks finished</span>
        </div>
        <div className="kpi-card pastel-blue">
          <span className="kpi-label">Tasks Completed</span>
          <strong className="kpi-value">{completed}</strong>
          <span className="kpi-sub">Total done</span>
        </div>
        <div className="kpi-card pastel-pink">
          <span className="kpi-label">Weekly Hours</span>
          <strong className="kpi-value">{weeklyTotal.toFixed(1)}h</strong>
          <span className="kpi-sub">Logged this week</span>
        </div>
        <div className="kpi-card pastel-purple">
          <span className="kpi-label">Monthly Hours</span>
          <strong className="kpi-value">{monthlyEstimate.toFixed(0)}h</strong>
          <span className="kpi-sub">Estimated total</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-head">
            <h3>Weekly Study Hours</h3>
            <span className="badge-soft">Mon – Sun</span>
          </div>
          <BarChart
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
            values={weeklyHours}
            suffix="h"
          />
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Monthly Progress</h3>
            <span className="badge-soft">Weeks 1 – 4</span>
          </div>
          <BarChart
            labels={["Week 1", "Week 2", "Week 3", "Week 4"]}
            values={[14, 16.5, 18, Number(weeklyTotal.toFixed(1))]}
            suffix="h"
          />
        </div>
      </div>
    </section>
  );
}
