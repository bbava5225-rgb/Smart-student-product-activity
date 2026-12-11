import { useEffect, useState } from "react";
import { DEFAULT_DATA, SECTION_TITLES, STORAGE_KEY } from "./data/defaultData";
import { createItem, deleteItem, fetchItems, updateItem } from "./api";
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

  useEffect(() => {
    let cancelled = false;
    fetchItems()
      .then((tasks) => {
        if (!cancelled) {
          setAppData((prev) => ({ ...prev, tasks }));
        }
      })
      .catch((err) => {
        console.warn("Backend unavailable, using local storage:", err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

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

  const handleToggleTask = async (id) => {
    const target = appData.tasks.find((t) => t.id === id);
    if (!target) return;
    const nextCompleted = !target.completed;

    setAppData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t)),
    }));

    try {
      const updated = await updateItem(id, { completed: nextCompleted });
      setAppData((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? updated : t)),
      }));
    } catch (err) {
      console.warn("Failed to sync task update with backend:", err.message);
    }
  };

  const handleAddTask = async (newTask) => {
    try {
      const created = await createItem(newTask);
      setAppData((prev) => ({
        ...prev,
        tasks: [created, ...prev.tasks],
      }));
    } catch (err) {
      console.warn("Failed to save task to backend, saving locally:", err.message);
      setAppData((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
      }));
    }
  };

  const handleDeleteTask = async (id) => {
    setAppData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));

    try {
      await deleteItem(id);
    } catch (err) {
      console.warn("Failed to delete task from backend:", err.message);
    }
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
