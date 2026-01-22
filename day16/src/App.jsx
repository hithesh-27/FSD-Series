import React from 'react'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import Media from './pages/Media'
import Hero from './pages/Hero'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/hero' element={<Hero />} />
      <Route path='/services' element={<Services />} />
      <Route path='/about' element={<About />} />
      <Route path='/media' element={<Media />} />
      <Route path='/contact' element={<Contact />} />
    </Routes>
  )
}
