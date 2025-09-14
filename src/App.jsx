import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbarfolder/Navbar'
import Moods from './Pages/Moods'
import Home from './Pages/Home'
import Memories from './Pages/Memories'
import About from './Pages/About'

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/moods" element={<Moods />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  )
}
