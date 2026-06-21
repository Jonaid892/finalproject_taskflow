function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-label">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span className="task-title">{task.title}</span>
      </label>
      <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
      <button className="delete-btn" onClick={() => onDelete(task.id)} aria-label="Delete task">
        ✕
      </button>
    </li>
  )
}

export default TaskItem
