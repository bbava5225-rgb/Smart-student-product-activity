const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent read performance.
db.pragma('journal_mode = WAL');

// Initialize tables on startup.
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    subject TEXT DEFAULT 'General',
    date TEXT DEFAULT '',
    time TEXT DEFAULT '',
    priority TEXT DEFAULT 'Medium',
    completed INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Ensure new columns exist if database.sqlite was created earlier.
const existingCols = new Set(
  db.prepare('PRAGMA table_info(items)').all().map((col) => col.name)
);
if (!existingCols.has('date')) {
  db.exec("ALTER TABLE items ADD COLUMN date TEXT DEFAULT ''");
}
if (!existingCols.has('time')) {
  db.exec("ALTER TABLE items ADD COLUMN time TEXT DEFAULT ''");
}
if (!existingCols.has('priority')) {
  db.exec("ALTER TABLE items ADD COLUMN priority TEXT DEFAULT 'Medium'");
}

// Seed 2 sample rows if the table is empty.
const { count } = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (count === 0) {
  const insert = db.prepare(
    'INSERT INTO items (title, subject, date, time, priority, completed) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const seedMany = db.transaction((rows) => {
    for (const row of rows) {
      insert.run(row.title, row.subject, row.date, row.time, row.priority, row.completed);
    }
  });

  seedMany([
    {
      title: 'Review Calculus Chapter 4',
      subject: 'Mathematics',
      date: '2026-12-11',
      time: '16:00',
      priority: 'High',
      completed: 0,
    },
    {
      title: 'Summarize Biology Lecture Notes',
      subject: 'Science',
      date: '2026-12-11',
      time: '18:30',
      priority: 'Medium',
      completed: 1,
    },
  ]);
}

module.exports = db;
