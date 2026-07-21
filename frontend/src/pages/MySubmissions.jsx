import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Editor from '@monaco-editor/react'
import Navbar from '../components/Navbar'

function MySubmissions() {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')

    axios.get('http://localhost:3000/my-submissions', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => {
        setSubmissions(response.data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch submissions:', err)
        setLoading(false)
      })
  }, [])

  const verdictStyle = {
    Accepted: { color: '#3fb950', background: 'rgba(63,185,80,0.12)' },
    'Wrong Answer': { color: '#f85149', background: 'rgba(248,81,73,0.12)' },
    'Runtime Error': { color: '#d29922', background: 'rgba(210,153,34,0.12)' },
  }

  function toggleExpand(id) {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0d1117', color: '#e6edf3' }}>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 24px' }}>
        <h1 style={{ fontSize: '1.6rem', marginBottom: '24px' }}>My Submissions</h1>

        {loading ? (
          <p style={{ color: '#8b949e' }}>Loading...</p>
        ) : submissions.length === 0 ? (
          <p style={{ color: '#8b949e' }}>You haven't submitted anything yet.</p>
        ) : (
          <div style={{ border: '1px solid #2a2f3a', borderRadius: '10px', overflow: 'hidden' }}>
            {submissions.map((sub, index) => (
              <div key={sub.id} style={{
                borderBottom: index !== submissions.length - 1 ? '1px solid #2a2f3a' : 'none',
              }}>
                {/* Clickable row header */}
                <div
                  onClick={() => toggleExpand(sub.id)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 20px',
                    background: '#161b22',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 500 }}>
                      {expandedId === sub.id ? '▾' : '▸'} {sub.title || 'Untitled submission'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#8b949e', marginTop: '4px' }}>
                      {new Date(sub.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      ...(verdictStyle[sub.verdict] || { color: '#8b949e', background: 'rgba(139,148,158,0.12)' }),
                      padding: '5px 14px',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}>
                      {sub.verdict || sub.status}
                    </span>
                    {sub.problem_id && (
                      <Link
                        to={`/problem/${sub.problem_id}`}
                        onClick={(e) => e.stopPropagation()}
                        style={{ fontSize: '0.8rem', color: '#ffb454' }}
                      >
                        Open problem
                      </Link>
                    )}
                  </div>
                </div>

                {/* Expandable code view */}
                {expandedId === sub.id && (
                  <div style={{ borderTop: '1px solid #2a2f3a' }}>
                    <Editor
                      height="250px"
                      defaultLanguage="python"
                      value={sub.code}
                      theme="vs-dark"
                      options={{
                        readOnly: true,
                        fontSize: 13,
                        minimap: { enabled: false },
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MySubmissions