import React, { useState } from 'react'
import Home from './pages/Home'
import Auth from './auth/Auth'

export default function App() {
  const [showAuth, setShowAuth] = useState(false)

  return (
    <>
      {showAuth ? (
        <Auth setShowAuth={setShowAuth} />
      ) : (
        <Home setShowAuth={setShowAuth} />
      )}
    </>
  )
}
