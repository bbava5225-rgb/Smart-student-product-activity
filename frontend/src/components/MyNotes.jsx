import { useState } from "react";

export default function MyNotes({ notes, onSaveNote, onDeleteNote }) {
  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [color, setColor] = useState("lavender");
  const [content, setContent] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setSubject("Mathematics");
    setColor("lavender");
    setContent("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle || !trimmedContent) return;

    onSaveNote({
      id: editId ?? Date.now(),
      title: trimmedTitle,
      subject,
      color,
      content: trimmedContent,
    }, Boolean(editId));

    resetForm();
  };

  const startEdit = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setSubject(note.subject);
    setColor(note.color || "lavender");
    setContent(note.content);
  };

  const filteredNotes = notes.filter((n) =>
    subjectFilter === "all" ? true : n.subject === subjectFilter
  );

  return (
    <section className="page-section">
      <div className="card">
        <div className="card-head">
          <h3>{editId ? "Edit Study Note" : "Create a Study Note"}</h3>
          <span className="badge-soft">Organize by Subject</span>
        </div>
        <form className="note-form" onSubmit={handleSubmit}>
          <div className="note-form-row">
            <input
              type="text"
              placeholder="Note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <select
              aria-label="Note Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Science">Science</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Literature">Literature</option>
              <option value="General">General</option>
            </select>
            <select
              aria-label="Note Color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              <option value="lavender">Lavender</option>
              <option value="pink">Baby Pink</option>
              <option value="blue">Sky Blue</option>
              <option value="purple">Pastel Purple</option>
            </select>
          </div>
          <textarea
            rows={3}
            placeholder="Write key formulas, summaries, or reminders..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <div className="note-form-actions">
            <button type="submit" className="btn btn-primary">
              {editId ? "Update Note" : "Save Note"}
            </button>
            {editId && (
              <button type="button" className="btn btn-soft" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="card-head wrap-head">
          <h3>My Notes</h3>
          <select
            className="compact-select"
            aria-label="Filter notes by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
          >
            <option value="all">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Science">Science</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Literature">Literature</option>
            <option value="General">General</option>
          </select>
        </div>
        <div className="notes-grid">
          {filteredNotes.length === 0 ? (
            <p className="muted">No notes for this subject yet.</p>
          ) : (
            filteredNotes.map((note) => (
              <div key={note.id} className={`note-card note-${note.color || "lavender"}`}>
                <div>
                  <h4>{note.title}</h4>
                  <p>{note.content}</p>
                </div>
                <div className="note-footer">
                  <span className="tag tag-subject">{note.subject}</span>
                  <div className="note-actions">
                    <button type="button" className="link-btn" onClick={() => startEdit(note)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete-icon-btn"
                      onClick={() => onDeleteNote(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
