import { useMemo, useState } from 'react'
import './App.css'

type Task = {
  id: number
  title: string
  done: boolean
}

let nextId = 3

const initialTasks: Task[] = [
  { id: 1, title: 'Set up the Cloud Agent environment', done: true },
  { id: 2, title: 'Scaffold the starter app', done: false },
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [draft, setDraft] = useState('')

  const remaining = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks],
  )

  const addTask = (event: React.FormEvent) => {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    setTasks((current) => [...current, { id: nextId++, title, done: false }])
    setDraft('')
  }

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const removeTask = (id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <main className="app">
      <section className="card">
        <header className="card__header">
          <h1>Task Tracker</h1>
          <p className="card__subtitle">
            A starter app to verify the development environment end to end.
          </p>
        </header>

        <form className="composer" onSubmit={addTask}>
          <input
            className="composer__input"
            aria-label="New task"
            placeholder="Add a task and press Enter…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button className="composer__button" type="submit">
            Add
          </button>
        </form>

        <ul className="tasks">
          {tasks.length === 0 && (
            <li className="tasks__empty">No tasks yet — add your first one.</li>
          )}
          {tasks.map((task) => (
            <li key={task.id} className="task">
              <label className="task__label">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={task.done ? 'task__title task__title--done' : 'task__title'}>
                  {task.title}
                </span>
              </label>
              <button
                className="task__remove"
                type="button"
                aria-label={`Delete ${task.title}`}
                onClick={() => removeTask(task.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <footer className="card__footer">
          <span data-testid="remaining">{remaining} remaining</span>
          <span>{tasks.length} total</span>
        </footer>
      </section>
    </main>
  )
}

export default App
