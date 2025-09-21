import { useEffect, useMemo, useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext.jsx'
import { format } from 'date-fns'

const STATUS = ['To Do','In Progress','Completed']

export default function Dashboard() {
  const { token, user, logout } = useAuth()
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '', dueDate: '', status: 'To Do' })
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!token) return
    api.defaults.headers.common.Authorization = `Bearer ${token}`
    load()
  }, [token])

  async function load() {
    const { data } = await api.get('/tasks')
    setTasks(data)
  }

  function onChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      if (editingId) {
        const { data } = await api.put(`/tasks/${editingId}`, form)
        setTasks((t) => t.map((x) => (x._id === editingId ? data : x)))
        setEditingId(null)
      } else {
        const { data } = await api.post('/tasks', form)
        setTasks((t) => [data, ...t])
      }
      setForm({ title: '', description: '', dueDate: '', status: 'To Do' })
    } catch (err) {
      setError(err?.response?.data?.message || 'Save failed')
    }
  }

  function edit(task) {
    setEditingId(task._id)
    setForm({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate ? task.dueDate.slice(0,10) : '',
      status: task.status
    })
  }

  async function remove(id) {
    await api.delete(`/tasks/${id}`)
    setTasks((t) => t.filter((x) => x._id !== id))
  }

  const sorted = useMemo(() => tasks.slice().sort((a,b) => (a.dueDate||'') > (b.dueDate||'') ? 1 : -1), [tasks])

  return (
    <div>
      <div className="row between center mb">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="secondary" onClick={logout}>Logout</button>
      </div>

      <div className="card mb">
        <h3>{editingId ? 'Edit Task' : 'New Task'}</h3>
        {error && <p className="error">{error}</p>}
        <form onSubmit={onSubmit} className="form-grid">
          <div className="col-6"><input name="title" placeholder="Task title e.g. Submit report" value={form.title} onChange={onChange} required /></div>
          <div className="col-6"><input name="description" placeholder="Optional description" value={form.description} onChange={onChange} /></div>
          <div className="col-3"><input name="dueDate" type="date" value={form.dueDate} onChange={onChange} /></div>
          <div className="col-3">
            <select name="status" value={form.status} onChange={onChange}>
              {STATUS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="col-6 row gap">
            <button type="submit">{editingId ? 'Update' : 'Add'}</button>
            {editingId && <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm({ title:'', description:'', dueDate:'', status:'To Do' }) }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="list">
        {sorted.map(task => (
          <div key={task._id} className="item">
            <div className="grow">
              <div className="row between">
                <strong className="title">{task.title}</strong>
                <span className={`badge ${task.status.replace(/\s/g,'').toLowerCase()}`}>{task.status}</span>
              </div>
              {task.description && <p className="muted">{task.description}</p>}
              <p className="muted">Due: {task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : '—'}</p>
            </div>
            <div className="row gap">
              <button onClick={() => edit(task)}>Edit</button>
              <button className="danger" onClick={() => remove(task._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


