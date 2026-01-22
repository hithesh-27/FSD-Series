import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Card from './Card'

export default function App() {
  return (
    <div>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/card/:country" element={<Card />} />
      </Routes>
    </div>
  )
}
