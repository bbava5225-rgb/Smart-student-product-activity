export default function Topbar({ title, onOpenMenu, onQuickLogHour, onNewTask }) {
  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn mobile-only"
          aria-label="Open Menu"
          onClick={onOpenMenu}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div>
          <h1>{title}</h1>
          <p className="date-label">{todayFormatted}</p>
        </div>
      </div>
      <div className="topbar-actions">
        <button type="button" className="btn btn-soft" onClick={onQuickLogHour}>
          +1h Study
        </button>
        <button type="button" className="btn btn-primary" onClick={onNewTask}>
          + New Task
        </button>
      </div>
    </header>
  );
}
