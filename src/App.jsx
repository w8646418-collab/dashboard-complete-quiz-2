import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Features from "./pages/Features"
import About from "./pages/About"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Registration from "./pages/Registration"
import Contact from "./pages/Contact"
import CreatePost from "./pages/CreatePost"
import HashtagPlanner from "./pages/HashtagPlanner"

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/features" element={<Features />} />
            <Route path="/about" element={<About />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/hashtag-planner" element={<HashtagPlanner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App