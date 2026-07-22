import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../components/Navbar'

const PAGE_SIZE = 20

function ProblemList() {
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/problems`)
      .then(response => {
        setProblems(response.data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch problems:', err)
        setLoading(false)
      })
  }, [])

  const difficultyStyle = {
    Easy: { color: '#a3be8c', background: 'rgba(163,190,140,0.15)' },
    Medium: { color: '#ebcb8b', background: 'rgba(235,203,139,0.15)' },
    Hard: { color: '#bf616a', background: 'rgba(191,97,106,0.15)' },
  }

  const filtered = problems.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const counts = {
    Easy: problems.filter(p => p.difficulty === 'Easy').length,
    Medium: problems.filter(p => p.difficulty === 'Medium').length,
    Hard: problems.filter(p => p.difficulty === 'Hard').length,
  }

  return (
    <div style={{ minHeight: '100vh', background: '#2e3440', color: '#eceff4' }}>
      <Navbar />

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px' }}>
        {/* Page header */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>Problems</h1>
          <p style={{ color: '#9099ab', margin: 0 }}>
            {problems.length} problems to sharpen your skills
          </p>
        </div>

        {/* Difficulty summary chips */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          {['Easy', 'Medium', 'Hard'].map(level => (
            <div key={level} style={{
              ...difficultyStyle[level],
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <span>{level}</span>
              <span style={{ opacity: 0.7 }}>{counts[level]}</span>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '24px' }}>
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
          >
            <circle cx="11" cy="11" r="7" stroke="#9099ab" strokeWidth="2" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#9099ab" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            placeholder="Search by problem name..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            style={{
              width: '100%',
              padding: '13px 16px 13px 44px',
              background: '#3b4252',
              border: '1px solid #4c566a',
              borderRadius: '10px',
              color: '#eceff4',
              fontSize: '0.95rem',
              outline: 'none',
            }}
          />
        </div>

        {loading ? (
          <p style={{ color: '#9099ab' }}>Loading problems...</p>
        ) : (
          <>
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #4c566a' }}>
              {pageItems.map((problem, index) => (
                <Link
                  key={problem.id}
                  to={`/problem/${problem.id}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '18px 22px',
                    background: '#3b4252',
                    borderBottom: index !== pageItems.length - 1 ? '1px solid #4c566a' : 'none',
                    transition: 'background 0.15s, padding-left 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#434c5e'
                    e.currentTarget.style.paddingLeft = '28px'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#3b4252'
                    e.currentTarget.style.paddingLeft = '22px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span style={{ color: '#9099ab', fontSize: '0.8rem', fontFamily: "'JetBrains Mono', monospace", width: '32px' }}>
                      #{problem.id}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.98rem' }}>{problem.title}</span>
                  </div>
                  <span style={{
                    ...difficultyStyle[problem.difficulty],
                    padding: '5px 14px',
                    borderRadius: '20px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}>
                    {problem.difficulty}
                  </span>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '28px' }}>
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                style={pageButtonStyle(page === 1)}
              >
                ← Prev
              </button>
              <span style={{ color: '#9099ab', fontSize: '0.85rem' }}>
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                style={pageButtonStyle(page === totalPages)}
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function pageButtonStyle(disabled) {
  return {
    padding: '8px 18px',
    background: '#3b4252',
    border: '1px solid #4c566a',
    borderRadius: '8px',
    color: disabled ? '#4c566a' : '#eceff4',
    fontSize: '0.85rem',
    fontWeight: 500,
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? 'default' : 'pointer',
  }
}

export default ProblemList