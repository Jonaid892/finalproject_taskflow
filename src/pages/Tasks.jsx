import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'

function Tasks() {
  const [tasks, setTasks] = useLocalStorage('taskflow-tasks', [])
  const [filter, setFilter] = useState('all')

  function addTask(newTask) {
    setTasks((prev) => [newTask, ...prev])
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const filters = ['all', 'active', 'completed']

  return (
    <div className="page tasks-page">
      <h1>My Tasks</h1>
      <TaskForm onAddTask={addTask} />

      <div className="filter-bar">
        {filters.map((f) => (
          <button
            key={f}
            className={filter === f ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  )
}

export default Tasks
