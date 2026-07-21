import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import ProblemList from './pages/ProblemList'
import ProblemDetail from './pages/ProblemDetail'
import Auth from './pages/Auth'
import MySubmissions from './pages/MySubmissions'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/problems" element={<ProblemList />} />
      <Route path="/problem/:id" element={<ProblemDetail />} />
      <Route path="/signup" element={<Auth mode="signup" />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/my-submissions" element={<MySubmissions />} />
    </Routes>
  )
}

export default App