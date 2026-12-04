import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const loadTasks = async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Tasks load nahi hui')
      setTasks(await response.json())
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const submitTask = async (event) => {
    event.preventDefault()
    setError('')

    try {
      const response = await fetch(editingId ? `${API_URL}/${editingId}` : API_URL, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message)
      }

      setTitle('')
      setDescription('')
      setEditingId(null)
      await loadTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const editTask = (task) => {
    setEditingId(task._id)
    setTitle(task.title)
    setDescription(task.description)
  }

  const deleteTask = async (id) => {
    setError('')
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Task delete nahi hui')
      await loadTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
  }

  return (
    <main className="app">
      <h1>MERN CRUD App</h1>

      <form className="task-form" onSubmit={submitTask}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Task title"
          required
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Task description"
        />
        <div className="form-actions">
          <button type="submit">{editingId ? 'Update Task' : 'Add Task'}</button>
          {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      {error && <p className="error">{error}</p>}

      <section className="task-list">
        {tasks.map((task) => (
          <article className="task-card" key={task._id}>
            <div>
              <h2>{task.title}</h2>
              {task.description && <p>{task.description}</p>}
            </div>
            <div className="card-actions">
              <button onClick={() => editTask(task)}>Edit</button>
              <button className="delete" onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          </article>
        ))}
        {!tasks.length && <p>No tasks yet.</p>}
      </section>
    </main>
  )
}

export default App
