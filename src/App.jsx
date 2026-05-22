import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import RadioPlayer from './pages/RadioPlayer'

function App() {
  return (
    <Router future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <Routes>
        <Route path="/" element={<RadioPlayer />} />
        <Route path="*" element={<RadioPlayer />} />
      </Routes>
    </Router>
  )
}

export default App
