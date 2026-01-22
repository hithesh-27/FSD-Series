import React from 'react'
import './Navigation.css'

export default function Navigation() {
    let list = ["Home", "About", "Services", "Contact","News"];
  return (
    <nav className='navbar'>
      <ul className='nav-list'>
        {list.map((item, index) => (
          <li key={index} className='nav-item'>{item}</li>
        ))}
      </ul>
    </nav>
  )
}
