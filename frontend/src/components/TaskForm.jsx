import { useState } from "react";

export function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) { setError("Task title cannot be empty."); return; }
    if (trimmed.length > 200) { setError("Title must be 200 characters or fewer."); return; }
    setError(null);
    setSubmitting(true);
    try {
      await onAdd(trimmed);
      setTitle("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          className="task-form__input"
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(null); }}
          maxLength={200}
          disabled={submitting}
        />
        <button className="task-form__btn" type="submit" disabled={submitting || !title.trim()}>
          {submitting ? "Adding…" : "Add Task"}
        </button>
      </div>
      {error && <p className="task-form__error">{error}</p>}
    </form>
  );
}
