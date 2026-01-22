import React from 'react'
import { Link } from 'react-router-dom'
import styles from './NavBar.module.css'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Media', path: '/media' },
  { name: 'Contact', path: '/contact' }
];

export default function NavBar() {
  return (
    <nav className={styles.navigation}>
      <ul className={styles.navitems}>
        {navItems.map((item, idx) => (
          <li key={idx} className={styles.navitem}>
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
