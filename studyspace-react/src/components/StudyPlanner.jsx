import { useState } from "react";
import TaskCard from "./TaskCard";

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

export default function StudyPlanner({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [date, setDate] = useState(getTodayDate);
  const [time, setTime] = useState("17:00");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("all");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAddTask({
      id: Date.now(),
      title: trimmed,
      subject,
      date,
      time,
      priority,
      completed: false,
    });

    setTitle("");
    setSubject("Mathematics");
    setDate(getTodayDate());
    setTime("17:00");
    setPriority("Medium");
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "pending") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <section className="page-section">
      <div className="card">
        <div className="card-head">
          <h3>Add New Study Task</h3>
          <span className="badge-soft">Plan &amp; Prioritize</span>
        </div>
        <form className="planner-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task title (e.g., Revise Calculus Ch. 4)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <select
            aria-label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="Mathematics">Mathematics</option>
            <option value="Science">Science</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Literature">Literature</option>
            <option value="History">History</option>
          </select>
          <input
            type="date"
            aria-label="Due Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <input
            type="time"
            aria-label="Due Time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
          <select
            aria-label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <button type="submit" className="btn btn-primary">
            + Add Task
          </button>
        </form>
      </div>

      <div className="card">
        <div className="card-head wrap-head">
          <h3>Your Study Tasks</h3>
          <div className="pill-filter-group">
            {["all", "pending", "completed"].map((key) => (
              <button
                key={key}
                type="button"
                className={`pill-filter ${filter === key ? "active" : ""}`}
                onClick={() => setFilter(key)}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="task-card-grid">
          {filteredTasks.length === 0 ? (
            <p className="muted">No tasks found in this view.</p>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                allowDelete
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
