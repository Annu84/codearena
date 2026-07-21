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
    axios.get('http://localhost:3000/problems')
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
    Easy: { color: 'var(--success)', background: 'rgba(63,185,80,0.12)' },
    Medium: { color: 'var(--warning)', background: 'rgba(210,153,34,0.12)' },
    Hard: { color: 'var(--error)', background: 'rgba(248,81,73,0.12)' },
  }

  const filtered = problems.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '40px 24px' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '4px' }}>Problems</h1>
        <p style={{ color: 'var(--text-dim)', marginTop: 0, marginBottom: '24px' }}>
          {problems.length} problems available
        </p>

        <input
          placeholder="Search problems..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          style={{
            width: '100%',
            padding: '12px 16px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text)',
            fontSize: '0.95rem',
            marginBottom: '24px',
            outline: 'none',
          }}
        />

        {loading ? (
          <p style={{ color: 'var(--text-dim)' }}>Loading problems...</p>
        ) : (
          <>
            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border)' }}>
              {pageItems.map((problem, index) => (
                <Link
                  key={problem.id}
                  to={`/problem/${problem.id}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 20px',
                    background: 'var(--surface)',
                    borderBottom: index !== pageItems.length - 1 ? '1px solid var(--border)' : 'none',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--surface)'}
                >
                  <span style={{ fontWeight: 500 }}>{problem.title}</span>
                  <span style={{
                    ...difficultyStyle[problem.difficulty],
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}>
                    {problem.difficulty}
                  </span>
                </Link>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                style={pageButtonStyle(page === 1)}
              >
                Prev
              </button>
              <span style={{ color: 'var(--text-dim)', padding: '8px 12px' }}>
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                style={pageButtonStyle(page === totalPages)}
              >
                Next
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
    padding: '8px 16px',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '6px',
    color: disabled ? 'var(--text-dim)' : 'var(--text)',
    opacity: disabled ? 0.5 : 1,
  }
}

export default ProblemList