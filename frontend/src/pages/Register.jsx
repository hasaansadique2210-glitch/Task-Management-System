import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { setAuthToken } from '../lib/api'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      login(data)
      setAuthToken(data.token)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="card">
      <h2>Register</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit} className="form-grid">
        <div className="col-12"><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div className="col-12"><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></div>
        <div className="col-12"><input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></div>
        <div className="col-12"><button type="submit">Create account</button></div>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}


