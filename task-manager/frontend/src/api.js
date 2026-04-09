const BASE_URL = '/tasks';

export async function fetchTasks(filter = 'all') {
  const url = filter !== 'all' ? `${BASE_URL}?status=${filter}` : BASE_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to load tasks');
  return res.json();
}

export async function createTask(title) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create task');
  return data;
}

export async function updateTask(id, fields) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update task');
  return data;
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || 'Failed to delete task');
  }
}
