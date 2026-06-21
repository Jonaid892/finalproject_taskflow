import { Link } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import StatsCard from '../components/StatsCard'

function Home() {
  const [tasks] = useLocalStorage('taskflow-tasks', [])

  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const pending = total - completed

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Welcome to TaskFlow</h1>
        <p>A simple, clean way to track what you need to get done.</p>
        <Link to="/tasks" className="cta-btn">
          Go to My Tasks
        </Link>
      </section>

      <section className="stats-grid">
        <StatsCard label="Total Tasks" value={total} icon="📋" />
        <StatsCard label="Completed" value={completed} icon="✅" />
        <StatsCard label="Pending" value={pending} icon="⏳" />
      </section>
    </div>
  )
}

export default Home
