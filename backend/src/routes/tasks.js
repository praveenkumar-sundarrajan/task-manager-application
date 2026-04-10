const express = require("express");
const router = express.Router();
const store = require("../store");

// GET /tasks — list all tasks, optional ?filter=completed|incomplete
router.get("/", (req, res) => {
  let tasks = store.getAll();
  const { filter } = req.query;
  if (filter === "completed") tasks = tasks.filter((t) => t.completed);
  else if (filter === "incomplete") tasks = tasks.filter((t) => !t.completed);
  res.json({ data: tasks });
});

// POST /tasks — create a task
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required and must be a non-empty string" });
  }
  if (title.trim().length > 200) {
    return res.status(400).json({ error: "title must be 200 characters or fewer" });
  }
  const task = store.create({ title });
  res.status(201).json({ data: task });
});

// PATCH /tasks/:id — update a task (status and/or title)
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be a boolean" });
  }
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }
  if (completed === undefined && title === undefined) {
    return res.status(400).json({ error: "provide at least one of: completed, title" });
  }

  const task = store.update(id, { completed, title });
  if (!task) return res.status(404).json({ error: "task not found" });
  res.json({ data: task });
});

// DELETE /tasks/:id — delete a task
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const deleted = store.delete(id);
  if (!deleted) return res.status(404).json({ error: "task not found" });
  res.json({ data: { id, deleted: true } });
});

module.exports = router;
