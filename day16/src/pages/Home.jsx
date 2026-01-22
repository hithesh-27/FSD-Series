import React from 'react'
import NavBar from '../navigation/NavBar'
import Hero from './Hero'
import About from './About'
import Media from './Media'
import Contact from './Contact'
import Services from './Services'

export default function Home() {
  return (
    <div>
      <NavBar />
      <Hero />
      <Services />
      <About />
      <Media />
      <Contact />
    </div>
  )
}
