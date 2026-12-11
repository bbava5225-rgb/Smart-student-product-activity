export default function TaskCard({ task, allowDelete, onToggle, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-card-top">
        <label className="task-check-wrap">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <span className="task-card-title">{task.title}</span>
        </label>
        {allowDelete && (
          <button
            type="button"
            className="delete-icon-btn"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        )}
      </div>

      <div className="task-badges">
        <span className="tag tag-subject">{task.subject}</span>
        <span className={`tag tag-${task.priority}`}>{task.priority}</span>
        <span className="tag tag-date">
          {task.date} {task.time || ""}
        </span>
      </div>
    </div>
  );
}
