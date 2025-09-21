import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext.jsx'
import { setAuthToken } from '../lib/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/auth/login', { email, password })
      login(data)
      setAuthToken(data.token)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit} className="form-grid">
        <div className="col-12"><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></div>
        <div className="col-12"><input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></div>
        <div className="col-12"><button type="submit">Login</button></div>
      </form>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  )
}


