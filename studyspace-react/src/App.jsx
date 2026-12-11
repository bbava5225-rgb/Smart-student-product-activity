import { useEffect, useState } from "react";
import { DEFAULT_DATA, SECTION_TITLES, STORAGE_KEY } from "./data/defaultData";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import StudyPlanner from "./components/StudyPlanner";
import MyNotes from "./components/MyNotes";
import HabitTracker from "./components/HabitTracker";
import ProgressTracker from "./components/ProgressTracker";
import Settings from "./components/Settings";

function loadInitialData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return structuredClone(DEFAULT_DATA);
}

export default function App() {
  const [appData, setAppData] = useState(loadInitialData);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // ignore storage errors
    }
  }, [appData]);

  useEffect(() => {
    document.body.setAttribute("data-theme", appData.settings.theme);
  }, [appData.settings.theme]);

  const navigateTo = (section) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  const handleQuickLogHour = () => {
    const todayIdx = (new Date().getDay() + 6) % 7;
    setAppData((prev) => {
      const nextHours = [...prev.weeklyHours];
      nextHours[todayIdx] = Number((nextHours[todayIdx] + 1).toFixed(1));
      return { ...prev, weeklyHours: nextHours };
    });
  };

  const handleToggleTask = (id) => {
    setAppData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    }));
  };

  const handleAddTask = (newTask) => {
    setAppData((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
    }));
  };

  const handleDeleteTask = (id) => {
    setAppData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const handleSaveNote = (note, isEdit) => {
    setAppData((prev) => ({
      ...prev,
      notes: isEdit
        ? prev.notes.map((n) => (n.id === note.id ? note : n))
        : [note, ...prev.notes],
    }));
  };

  const handleDeleteNote = (id) => {
    setAppData((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  const handleAddHabit = (title) => {
    setAppData((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          id: Date.now(),
          title,
          week: [false, false, false, false, false, false, false],
        },
      ],
    }));
  };

  const handleToggleHabitDay = (habitId, dayIdx) => {
    setAppData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const week = [...h.week];
        week[dayIdx] = !week[dayIdx];
        return { ...h, week };
      }),
    }));
  };

  const handleDeleteHabit = (habitId) => {
    setAppData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  };

  const handleSaveProfile = (profile) => {
    setAppData((prev) => ({ ...prev, profile }));
  };

  const handleUpdateSettings = (patch) => {
    setAppData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleResetData = () => {
    setAppData(structuredClone(DEFAULT_DATA));
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${sidebarOpen ? "" : "hidden"}`}
        onClick={() => setSidebarOpen(false)}
      />

      <div className="app-shell">
        <Sidebar
          activeSection={activeSection}
          onNavigate={navigateTo}
          profile={appData.profile}
          isOpen={sidebarOpen}
        />

        <div className="main-wrapper">
          <Topbar
            title={SECTION_TITLES[activeSection] || "StudySpace"}
            onOpenMenu={() => setSidebarOpen(true)}
            onQuickLogHour={handleQuickLogHour}
            onNewTask={() => navigateTo("planner")}
          />

          {activeSection === "dashboard" && (
            <Dashboard
              tasks={appData.tasks}
              weeklyHours={appData.weeklyHours}
              showQuotes={appData.settings.quotes}
              onNavigate={navigateTo}
              onToggleTask={handleToggleTask}
            />
          )}

          {activeSection === "planner" && (
            <StudyPlanner
              tasks={appData.tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          )}

          {activeSection === "notes" && (
            <MyNotes
              notes={appData.notes}
              onSaveNote={handleSaveNote}
              onDeleteNote={handleDeleteNote}
            />
          )}

          {activeSection === "habits" && (
            <HabitTracker
              habits={appData.habits}
              onAddHabit={handleAddHabit}
              onToggleHabitDay={handleToggleHabitDay}
              onDeleteHabit={handleDeleteHabit}
            />
          )}

          {activeSection === "progress" && (
            <ProgressTracker
              tasks={appData.tasks}
              weeklyHours={appData.weeklyHours}
            />
          )}

          {activeSection === "settings" && (
            <Settings
              profile={appData.profile}
              settings={appData.settings}
              onSaveProfile={handleSaveProfile}
              onUpdateSettings={handleUpdateSettings}
              onResetData={handleResetData}
            />
          )}
        </div>
      </div>
    </>
  );
}
