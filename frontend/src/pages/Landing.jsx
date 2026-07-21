import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Landing() {
  const navigate = useNavigate()
  const isLoggedIn = !!localStorage.getItem('token')

  function handleStart() {
    navigate(isLoggedIn ? '/problems' : '/signup')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#2e3440', color: '#eceff4' }}>
      <Navbar />

      {/* Hero */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 24px 60px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.6rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>
          Sharpen your coding skills,<br />one problem at a time.
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#9099ab', marginBottom: '36px' }}>
          974 real coding problems. Instant, secure verdicts. Track every submission.
        </p>
        <button
          onClick={handleStart}
          style={{
            padding: '14px 36px', background: '#88c0d0', color: '#2e3440',
            border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '1rem',
          }}
        >
          Start Coding →
        </button>
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: '60px',
        padding: '32px 24px', borderTop: '1px solid #4c566a', borderBottom: '1px solid #4c566a',
      }}>
        <Stat number="974" label="Problems" />
        <Stat number="100%" label="Sandboxed Execution" />
        <Stat number="< 5s" label="Instant Verdicts" />
      </div>

      {/* Features */}
      <div style={{
        maxWidth: '900px', margin: '0 auto', padding: '60px 24px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px',
      }}>
        <FeatureCard
          title="Secure Sandboxing"
          text="Every submission runs in an isolated Docker container with strict resource and network limits."
        />
        <FeatureCard
          title="Real Judge Logic"
          text="Your code is tested against hidden test cases, just like real coding interviews and platforms."
        />
        <FeatureCard
          title="Track Your Progress"
          text="Every submission is saved to your account, with full history and past code."
        />
      </div>
    </div>
  )
}

function Stat({ number, label }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#88c0d0' }}>{number}</div>
      <div style={{ fontSize: '0.85rem', color: '#9099ab', marginTop: '4px' }}>{label}</div>
    </div>
  )
}

function FeatureCard({ title, text }) {
  return (
    <div style={{
      background: '#3b4252', border: '1px solid #4c566a', borderRadius: '10px', padding: '24px',
    }}>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>{title}</h3>
      <p style={{ color: '#9099ab', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{text}</p>
    </div>
  )
}

export default Landing