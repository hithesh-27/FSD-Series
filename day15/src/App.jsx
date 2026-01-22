import React from 'react'
import Navigation from './component/nav/Navigation'
import CustomButton from './component/button/CustomButton'
import Home from './pages/Home'
import './App.css'

export default function App() {
  return (
    <>
      <Navigation />

      <header className='hero'>
        <div className='hero-inner app-container'>
          <h1>Welcome to My App</h1>
          <p>This is a simple React application with beautiful UI and great features.</p>
          <div className='hero-actions'>
            <button className='custom-button'>Main Button</button>
            <CustomButton />
          </div>
        </div>
      </header>

      <Home />
    </>
  )
}
