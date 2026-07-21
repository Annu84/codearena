import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const username = localStorage.getItem('username')

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    navigate('/')
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 32px',
      borderBottom: '1px solid #2a2f3a',
      background: '#161b22',
    }}>
      <Link to="/" style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '1.3rem',
        fontWeight: 700,
        color: '#ffb454',
      }}>
        &lt;CodeArena/&gt;
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {username ? (
          <>
            <Link to="/my-submissions" style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              My Submissions
            </Link>
            <span style={{ color: '#8b949e', fontSize: '0.9rem' }}>Hi, {username}</span>
            <button onClick={handleLogout} style={{
              background: 'none', border: '1px solid #2a2f3a', color: '#e6edf3',
              padding: '6px 14px', borderRadius: '6px', fontSize: '0.85rem',
            }}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#8b949e', fontSize: '0.9rem' }}>Log in</Link>
            <Link to="/signup" style={{
              background: '#ffb454', color: '#0d1117', padding: '6px 16px',
              borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600,
            }}>
              Sign up
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

export default Navbar