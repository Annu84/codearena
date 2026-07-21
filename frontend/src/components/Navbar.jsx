import { Link, useNavigate, useLocation } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const username = localStorage.getItem('username')

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    navigate('/')
  }

  const navLinkStyle = (path) => ({
    color: location.pathname === path ? '#eceff4' : '#9099ab',
    fontSize: '0.9rem',
    fontWeight: 500,
    padding: '8px 4px',
    borderBottom: location.pathname === path ? '2px solid #88c0d0' : '2px solid transparent',
    transition: 'color 0.15s',
  })

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 32px',
      height: '64px',
      borderBottom: '1px solid #4c566a',
      background: '#3b4252',
    }}>
      {/* Left: logo + nav links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <rect width="26" height="26" rx="7" fill="#88c0d0" />
            <path
              d="M9 8.5L5.5 13L9 17.5M17 8.5L20.5 13L17 17.5"
              stroke="#2e3440"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '1.2rem',
            fontWeight: 700,
            color: '#eceff4',
            letterSpacing: '-0.3px',
          }}>
            CodeArena
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '28px', height: '64px', alignItems: 'center' }}>
          <Link to="/problems" style={navLinkStyle('/problems')}>Problems</Link>
          {username && (
            <Link to="/my-submissions" style={navLinkStyle('/my-submissions')}>Submissions</Link>
          )}
        </div>
      </div>

      {/* Right: auth area */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        {username ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: '#88c0d0', color: '#2e3440',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: 700,
              }}>
                {username[0].toUpperCase()}
              </div>
              <span style={{ color: '#eceff4', fontSize: '0.9rem', fontWeight: 500 }}>{username}</span>
            </div>
            <button onClick={handleLogout} style={{
              background: 'none', border: '1px solid #4c566a', color: '#eceff4',
              padding: '7px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 500,
            }}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#9099ab', fontSize: '0.9rem', fontWeight: 500 }}>
              Log in
            </Link>
            <Link to="/signup" style={{
              background: '#88c0d0', color: '#2e3440', padding: '8px 20px',
              borderRadius: '6px', fontSize: '0.85rem', fontWeight: 700,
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