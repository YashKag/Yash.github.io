import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NewsDetector from './pages/NewsDetector'
import HowItWorks from './pages/HowItWorks'
import AboutUs from './pages/AboutUs'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <div className="app-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>

        <Navbar />

        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detector" element={<NewsDetector />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<AboutUs />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>Powered by local AI • Your data stays on your machine</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
