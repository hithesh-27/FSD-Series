import React from 'react'
import styles from './Navigation.module.css'

export default function Navigation({ setShowAuth }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>🍽️ FoodHub</div>
        <ul className={styles.navMenu}>
          <li><a href="#home" className={styles.navLink}>Home</a></li>
          <li><a href="#menu" className={styles.navLink}>Menu</a></li>
          <li><a href="#about" className={styles.navLink}>About</a></li>
          <li><a href="#contact" className={styles.navLink}>Contact</a></li>
        </ul>
        <button className={styles.orderBtn} onClick={() => setShowAuth(true)}>Order Now</button>
      </div>
    </nav>
  )
}
