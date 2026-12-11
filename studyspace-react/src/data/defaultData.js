export const STORAGE_KEY = "studyspace_app_data_v1";

export const DEFAULT_DATA = {
  tasks: [
    {
      id: 101,
      title: "Revise Linear Algebra Vectors",
      subject: "Mathematics",
      date: "2026-12-10",
      time: "16:00",
      priority: "High",
      completed: true,
    },
    {
      id: 102,
      title: "Build Responsive Portfolio Layout",
      subject: "Computer Science",
      date: "2026-12-11",
      time: "18:30",
      priority: "High",
      completed: false,
    },
    {
      id: 103,
      title: "Summarize Thermodynamics Ch. 3",
      subject: "Science",
      date: "2026-12-12",
      time: "10:00",
      priority: "Medium",
      completed: false,
    },
    {
      id: 104,
      title: "Essay Outline: Modern Poetry",
      subject: "Literature",
      date: "2026-12-13",
      time: "14:00",
      priority: "Low",
      completed: false,
    },
  ],
  notes: [
    {
      id: 201,
      title: "CSS Grid Quick Cheatsheet",
      subject: "Computer Science",
      color: "lavender",
      content:
        "Use display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); for responsive card layouts.",
    },
    {
      id: 202,
      title: "Physics Formulas",
      subject: "Science",
      color: "pink",
      content: "F = m * a\nKE = 1/2 m v^2\nP = W / t",
    },
    {
      id: 203,
      title: "Exam Revision Checklist",
      subject: "Mathematics",
      color: "blue",
      content:
        "1. Practice 10 derivative problems\n2. Review integration by parts\n3. Solve past paper #2",
    },
  ],
  habits: [
    {
      id: 301,
      title: "Read 20 pages of textbook",
      week: [true, true, true, false, true, false, false],
    },
    {
      id: 302,
      title: "Review class notes before bed",
      week: [true, true, false, true, true, false, false],
    },
    {
      id: 303,
      title: "25-min distraction-free focus",
      week: [true, false, true, true, false, false, false],
    },
  ],
  weeklyHours: [2.5, 3.0, 2.0, 4.0, 3.5, 1.5, 2.0],
  profile: {
    name: "Bavatharani",
    major: "Computer Science Student",
    bio: "Focused on building smart study habits and staying organized every day.",
  },
  settings: {
    theme: "lavender",
    reminders: true,
    quotes: true,
  },
};

export const QUOTES = [
  '"Small progress each day adds up to big results."',
  '"Focus on being productive instead of busy."',
  '"Consistency turns small efforts into extraordinary achievements."',
  '"Your future self will thank you for studying today."',
];

export const SECTION_TITLES = {
  dashboard: "Dashboard",
  planner: "Study Planner",
  notes: "My Notes",
  habits: "Habit Tracker",
  progress: "Progress Tracker",
  settings: "Profile & Settings",
};
