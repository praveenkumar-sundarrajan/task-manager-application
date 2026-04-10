import { useState } from "react";

export function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    setBusy(true);
    try { await onToggle(task.id); } finally { setBusy(false); }
  };

  const handleDelete = async () => {
    setBusy(true);
    try { await onDelete(task.id); } catch { setBusy(false); }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) { setEditing(false); return; }
    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } catch {
      // keep editing open on error
    } finally {
      setBusy(false);
    }
  };

  const date = new Date(task.createdAt).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <li className={`task-item${task.completed ? " task-item--done" : ""}${busy ? " task-item--busy" : ""}`}>
      <button
        className="task-item__check"
        onClick={handleToggle}
        disabled={busy}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        title={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed ? (
          <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/><path d="M6 10l3 3 5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/></svg>
        ) : (
          <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/></svg>
        )}
      </button>

      <div className="task-item__body">
        {editing ? (
          <form onSubmit={handleEditSubmit} className="task-item__edit-form">
            <input
              className="task-item__edit-input"
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              maxLength={200}
              onKeyDown={(e) => { if (e.key === "Escape") { setEditing(false); setEditValue(task.title); } }}
            />
            <button type="submit" className="task-item__edit-save" disabled={busy}>Save</button>
            <button type="button" className="task-item__edit-cancel" onClick={() => { setEditing(false); setEditValue(task.title); }}>Cancel</button>
          </form>
        ) : (
          <span className="task-item__title" onDoubleClick={() => !task.completed && setEditing(true)}>
            {task.title}
          </span>
        )}
        <span className="task-item__date">{date}</span>
      </div>

      <div className="task-item__actions">
        {!task.completed && !editing && (
          <button className="task-item__btn task-item__btn--edit" onClick={() => setEditing(true)} disabled={busy} title="Edit">
            <svg viewBox="0 0 20 20" fill="none"><path d="M14.5 3.5l2 2-10 10H4.5v-2l10-10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
          </button>
        )}
        <button className="task-item__btn task-item__btn--delete" onClick={handleDelete} disabled={busy} title="Delete">
          <svg viewBox="0 0 20 20" fill="none"><path d="M4 6h12M8 6V4h4v2M9 10v5M11 10v5M5 6l1 11h8l1-11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </li>
  );
}
