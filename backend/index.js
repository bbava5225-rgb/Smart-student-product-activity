const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Fetch all items ordered by newest first
app.get('/api/items', (_req, res) => {
  const items = db
    .prepare('SELECT * FROM items ORDER BY datetime(created_at) DESC, id DESC')
    .all();
  res.json(items);
});

// Create a new item
app.post('/api/items', (req, res) => {
  const {
    title,
    subject = 'General',
    date = '',
    time = '',
    priority = 'Medium',
    completed = 0,
  } = req.body || {};

  if (typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });
  }

  const cleanSubject = typeof subject === 'string' && subject.trim() ? subject.trim() : 'General';
  const cleanDate = typeof date === 'string' ? date.trim() : '';
  const cleanTime = typeof time === 'string' ? time.trim() : '';
  const cleanPriority = ['High', 'Medium', 'Low'].includes(priority) ? priority : 'Medium';
  const cleanCompleted = completed ? 1 : 0;

  const info = db
    .prepare(
      'INSERT INTO items (title, subject, date, time, priority, completed) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(title.trim(), cleanSubject, cleanDate, cleanTime, cleanPriority, cleanCompleted);

  const created = db
    .prepare('SELECT * FROM items WHERE id = ?')
    .get(info.lastInsertRowid);

  return res.status(201).json(created);
});

// Update an item (e.g., toggle completed)
app.patch('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  const existing = db.prepare('SELECT * FROM items WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const { completed, title, subject, date, time, priority } = req.body || {};
  const nextTitle =
    typeof title === 'string' && title.trim().length > 0 ? title.trim() : existing.title;
  const nextSubject = typeof subject === 'string' ? subject.trim() : existing.subject;
  const nextDate = typeof date === 'string' ? date.trim() : existing.date;
  const nextTime = typeof time === 'string' ? time.trim() : existing.time;
  const nextPriority = ['High', 'Medium', 'Low'].includes(priority) ? priority : existing.priority;
  const nextCompleted =
    typeof completed === 'boolean' || typeof completed === 'number'
      ? completed
        ? 1
        : 0
      : existing.completed;

  db.prepare(
    'UPDATE items SET title = ?, subject = ?, date = ?, time = ?, priority = ?, completed = ? WHERE id = ?'
  ).run(nextTitle, nextSubject, nextDate, nextTime, nextPriority, nextCompleted, id);

  const updated = db.prepare('SELECT * FROM items WHERE id = ?').get(id);
  return res.json(updated);
});

// Delete an item by ID
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  const info = db.prepare('DELETE FROM items WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  return res.json({ deleted: true, id });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
