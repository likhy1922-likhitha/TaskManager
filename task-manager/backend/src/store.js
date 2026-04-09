// In-memory store - good enough for this exercise
// would swap this out for a DB in production

const { v4: uuidv4 } = require('uuid');

let tasks = [];

const getAll = () => tasks;

const getById = (id) => tasks.find(t => t.id === id);

const create = (title) => {
  const task = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
};

const update = (id, fields) => {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return null;
  tasks[idx] = { ...tasks[idx], ...fields };
  return tasks[idx];
};

const remove = (id) => {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
