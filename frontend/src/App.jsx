import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { FilterBar } from "./components/FilterBar";

export default function App() {
  const [filter, setFilter] = useState("");
  const { tasks, loading, error, addTask, toggleTask, editTask, deleteTask } = useTasks(filter);

  // Compute counts for the filter bar (always from full list via separate state)
  const total = tasks.length;
  const doneCount = tasks.filter((t) => t.completed).length;
  const activeCount = total - doneCount;

  const counts = {
    "": total,
    incomplete: activeCount,
    completed: doneCount,
  };

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-inner">
          <span className="app__logo">✦</span>
          <h1 className="app__title">Taskboard</h1>
        </div>
        <p className="app__subtitle">Stay on top of what matters</p>
      </header>

      <main className="app__main">
        <TaskForm onAdd={addTask} />

        <FilterBar active={filter} onChange={setFilter} counts={counts} />

        {loading && (
          <div className="state-message">
            <div className="spinner" />
            <span>Loading tasks…</span>
          </div>
        )}

        {!loading && error && (
          <div className="state-message state-message--error">
            <span>⚠ {error}</span>
          </div>
        )}

        {!loading && !error && tasks.length === 0 && (
          <div className="state-message state-message--empty">
            <span>{filter === "completed" ? "No completed tasks yet." : filter === "incomplete" ? "All caught up!" : "No tasks yet — add one above."}</span>
          </div>
        )}

        {!loading && !error && tasks.length > 0 && (
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
