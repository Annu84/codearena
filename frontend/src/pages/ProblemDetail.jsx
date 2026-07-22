import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import Editor from '@monaco-editor/react'
import Navbar from '../components/Navbar'

function ProblemDetail() {
  const { id } = useParams()
  const [problem, setProblem] = useState(null)
  const [code, setCode] = useState('# write your code here\n')
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/problems/${id}`)
      .then(response => setProblem(response.data))
      .catch(err => console.error('Failed to fetch problem:', err))
  }, [id])

  async function handleSubmit() {
    setSubmitting(true)
    setResult(null)

    const token = localStorage.getItem('token')

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/run`,
        { code, input, problemId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      pollForResult(response.data.jobId)
    } catch (err) {
      setSubmitting(false)
      setResult({
        verdict: 'Rate Limited',
        message: err.response?.data?.error || 'Something went wrong',
      })
    }
  }

  function pollForResult(jobId) {
    const interval = setInterval(async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/status/${jobId}`)
      if (res.data.state === 'completed') {
        clearInterval(interval)
        setResult(res.data.result)
        setSubmitting(false)
      } else if (res.data.state === 'failed') {
        clearInterval(interval)
        setResult({ verdict: 'Error', message: 'Job failed' })
        setSubmitting(false)
      }
    }, 500)
  }

  const verdictStyle = {
    Accepted: { color: '#a3be8c', background: 'rgba(63,185,80,0.12)' },
    'Wrong Answer': { color: '#bf616a', background: 'rgba(248,81,73,0.12)' },
    'Runtime Error': { color: '#ebcb8b', background: 'rgba(210,153,34,0.12)' },
    Error: { color: '#bf616a', background: 'rgba(248,81,73,0.12)' },
    'Rate Limited': { color: '#ebcb8b', background: 'rgba(210,153,34,0.12)' },
  }

  if (!problem) {
    return (
      <div>
        <Navbar />
        <p style={{ padding: '2rem', color: 'var(--text-dim)' }}>Loading...</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <div style={{ width: '38%', padding: '32px', overflowY: 'auto', borderRight: '1px solid var(--border)' }}>
          <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>&larr; Back to problems</Link>
          <h1 style={{ fontSize: '1.5rem', marginTop: '16px', marginBottom: '4px' }}>{problem.title}</h1>
          <p style={{ color: 'var(--text-dim)', marginTop: 0, fontSize: '0.85rem' }}>{problem.difficulty}</p>
          <p style={{ lineHeight: '1.7', marginTop: '20px', color: 'var(--text)' }}>{problem.description}</p>
        </div>

        <div style={{ width: '62%', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <Editor
              height="100%"
              defaultLanguage="python"
              value={code}
              onChange={setCode}
              theme="vs-dark"
              options={{ fontSize: 14, minimap: { enabled: false } }}
            />
          </div>

          {problem.check_type === 'io' && (
            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
              <label style={{ marginRight: '10px', fontSize: '0.85rem', color: 'var(--text-dim)' }}>Input (stdin):</label>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  width: '320px', padding: '8px 12px', background: 'var(--bg)',
                  border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px',
                }}
              />
            </div>
          )}

          <div style={{
            padding: '16px 24px', borderTop: '1px solid var(--border)', background: 'var(--surface)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              style={{
                padding: '10px 28px', background: submitting ? '#3a3a3a' : 'var(--accent)',
                color: '#2e3440', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem',
              }}
            >
              {submitting ? 'Running...' : 'Submit'}
            </button>

            {result && (
              <span style={{
                ...verdictStyle[result.verdict],
                padding: '6px 16px', borderRadius: '20px', fontWeight: 600, fontSize: '0.85rem',
              }}>
                {result.verdict}
              </span>
            )}
          </div>

          {result && (
            <pre style={{
              padding: '16px 24px', background: '#0a0d12', color: '#ccc', margin: 0,
              overflowY: 'auto', maxHeight: '140px', fontSize: '0.85rem', borderTop: '1px solid var(--border)',
            }}>
              {JSON.stringify(result, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProblemDetail