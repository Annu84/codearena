import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/Navbar'

function Auth({ mode }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    try {
      if (isSignup) {
        await axios.post('http://localhost:3000/signup', { username, email, password })
        navigate('/login')
      } else {
        const response = await axios.post('http://localhost:3000/login', { email, password })
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('username', response.data.user.username)
        navigate('/')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0d1117', color: '#e6edf3' }}>
      <Navbar />
      <div style={{ maxWidth: '360px', margin: '80px auto', padding: '0 24px' }}>
        <h1 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>
          {isSignup ? 'Create an account' : 'Log in'}
        </h1>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {isSignup && (
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={inputStyle}
            />
          )}
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          {error && <p style={{ color: '#f85149', fontSize: '0.85rem' }}>{error}</p>}

          <button type="submit" style={{
            padding: '10px', background: '#ffb454', color: '#0d1117',
            border: 'none', borderRadius: '8px', fontWeight: 700, marginTop: '8px',
          }}>
            {isSignup ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <p style={{ marginTop: '16px', fontSize: '0.85rem', color: '#8b949e' }}>
          {isSignup ? (
            <>Already have an account? <Link to="/login" style={{ color: '#ffb454' }}>Log in</Link></>
          ) : (
            <>Don't have an account? <Link to="/signup" style={{ color: '#ffb454' }}>Sign up</Link></>
          )}
        </p>
      </div>
    </div>
  )
}

const inputStyle = {
  padding: '10px 12px', background: '#161b22', border: '1px solid #2a2f3a',
  color: '#e6edf3', borderRadius: '6px', fontSize: '0.9rem',
}

export default Auth