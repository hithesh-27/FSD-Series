import React from 'react'
import Navigation from '../component/Navigation'
import styles from './Home.module.css'

export default function Home({ setShowAuth }) {
  const foodItems = [
    {
      id: 1,
      name: 'Margherita Pizza',
      image: '🍕',
      price: '$12.99',
      description: 'Fresh mozzarella, basil, and tomato sauce'
    },
    {
      id: 2,
      name: 'Grilled Salmon',
      image: '🐟',
      price: '$18.99',
      description: 'Perfectly grilled with lemon butter sauce'
    },
    {
      id: 3,
      name: 'Classic Burger',
      image: '🍔',
      price: '$10.99',
      description: 'Juicy beef patty with fresh vegetables'
    },
    {
      id: 4,
      name: 'Caesar Salad',
      image: '🥗',
      price: '$8.99',
      description: 'Crisp lettuce with Caesar dressing and croutons'
    },
    {
      id: 5,
      name: 'Spaghetti Carbonara',
      image: '🍝',
      price: '$14.99',
      description: 'Creamy Italian pasta with bacon and parmesan'
    },
    {
      id: 6,
      name: 'Chocolate Cake',
      image: '🍰',
      price: '$6.99',
      description: 'Rich and decadent chocolate dessert'
    }
  ]

  return (
    <div className={styles.container}>
      <Navigation setShowAuth={setShowAuth} />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to FoodHub</h1>
          <p className={styles.heroSubtitle}>Delicious food delivered to your door</p>
          <div className={styles.heroButtons}>
            <button className={styles.ctaButton} onClick={() => setShowAuth(true)}>Explore Menu</button>
            <button className={styles.signInBtn} onClick={() => setShowAuth(true)}>Sign In / Sign Up</button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className={styles.featured}>
        <h2 className={styles.sectionTitle}>Featured Dishes</h2>
        <div className={styles.foodGrid}>
          {foodItems.map((item) => (
            <div key={item.id} className={styles.foodCard}>
              <div className={styles.foodImage}>{item.image}</div>
              <h3 className={styles.foodName}>{item.name}</h3>
              <p className={styles.foodDesc}>{item.description}</p>
              <div className={styles.foodFooter}>
                <span className={styles.price}>{item.price}</span>
                <button className={styles.addBtn}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className={styles.about} id="about">
        <div className={styles.aboutContent}>
          <h2 className={styles.aboutTitle}>About FoodHub</h2>
          <p className={styles.aboutText}>
            We are committed to bringing you the freshest and most delicious food. 
            Our chefs prepare every dish with love and quality ingredients. 
            Order now and experience the taste of excellence!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contact} id="contact">
        <h2 className={styles.contactTitle}>Get in Touch</h2>
        <div className={styles.contactInfo}>
          <p>📞 Call us: +1 (555) 123-4567</p>
          <p>📧 Email: info@foodhub.com</p>
          <p>📍 Location: 123 Food Street, City, State 12345</p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2024 FoodHub. All rights reserved.</p>
      </footer>
    </div>
  )
}
