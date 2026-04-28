import React from 'react'
import { Routes, Route } from 'react-router-dom'
 import App from './App.jsx'
import ReviewSection from './components/ReviewSection.jsx'
import About from './components/About/About.jsx'
import Contact from './components/contact/Contact.jsx'
// import { Jobs } from './components/jobbs/Jobs.jsx'
import Courses from './components/courses/Courses.jsx'
import Jobs from './components/jobbs/Jobs.jsx'

const RctRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ReviewSection />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/jobs" element={<Jobs/>} />
      <Route path="/courses" element={<Courses />} />
      {/* <Route path="/" element={<App />} /> */}
      {/* <Route path="/home" element={<App />} /> */}
    </Routes>
  )
}

export default RctRoutes