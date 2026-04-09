const express = require('express');
const router = express.Router();
const store = require('../store');

// GET /tasks
router.get('/', (req, res) => {
  const { status } = req.query;
  let tasks = store.getAll();

  if (status === 'completed') {
    tasks = tasks.filter(t => t.completed);
  } else if (status === 'pending') {
    tasks = tasks.filter(t => !t.completed);
  }

  res.json(tasks);
});

// POST /tasks
router.post('/', (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Task title is required' });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ error: 'Title is too long (max 200 chars)' });
  }

  const task = store.create(title);
  res.status(201).json(task);
});

// PATCH /tasks/:id
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;

  const existing = store.getById(id);
  if (!existing) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const updates = {};

  if (typeof completed === 'boolean') {
    updates.completed = completed;
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    updates.title = title.trim();
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'No valid fields to update' });
  }

  const updated = store.update(id, updates);
  res.json(updated);
});

// DELETE /tasks/:id
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = store.remove(id);

  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(204).send();
});

module.exports = router;
