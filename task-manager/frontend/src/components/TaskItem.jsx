import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await onDelete(task.id);
    } finally {
      setBusy(false);
    }
  };

  const handleEditSave = async () => {
    const trimmed = editTitle.trim();
    if (!trimmed || trimmed === task.title) {
      setIsEditing(false);
      setEditTitle(task.title);
      return;
    }

    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
      setIsEditing(false);
    } catch (err) {
      // revert on error
      setEditTitle(task.title);
      setIsEditing(false);
    } finally {
      setBusy(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''} ${busy ? 'busy' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        disabled={busy}
      />

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleEditSave}
          onKeyDown={handleKeyDown}
          autoFocus
          maxLength={200}
        />
      ) : (
        <span
          className="task-title"
          onDoubleClick={() => !task.completed && setIsEditing(true)}
          title={task.completed ? '' : 'Double-click to edit'}
        >
          {task.title}
        </span>
      )}

      <div className="task-actions">
        {!task.completed && !isEditing && (
          <button
            className="btn-edit"
            onClick={() => setIsEditing(true)}
            disabled={busy}
            title="Edit"
          >
            Edit
          </button>
        )}
        <button
          className="btn-delete"
          onClick={handleDelete}
          disabled={busy}
          title="Delete"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
