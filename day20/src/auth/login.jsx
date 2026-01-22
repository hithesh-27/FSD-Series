import React, { useState } from 'react'
import styles from './login.module.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login attempt:', { email, password })
    alert('Login successful!')
  }

  return (
    <div className={styles.container}>
      <div className={styles.loginWrapper}>
        <div className={styles.loginBox}>
          <div className={styles.logoSection}>
            <h1 className={styles.logo}>🍽️ FoodHub</h1>
            <p className={styles.subtitle}>Welcome Back!</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input
                type="email"
                id="email"
                className={styles.input}
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className={styles.input}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className={styles.rememberForgot}>
              <label className={styles.rememberMe}>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#forgot" className={styles.forgotLink}>Forgot password?</a>
            </div>

            <button type="submit" className={styles.loginBtn}>Sign In</button>
          </form>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <div className={styles.socialLogin}>
            <button className={styles.socialBtn}>Google</button>
            <button className={styles.socialBtn}>Facebook</button>
          </div>

          <p className={styles.signupText}>
            Don't have an account? <a href="/signup" className={styles.signupLink}>Sign up here</a>
          </p>
        </div>

        <div className={styles.imageSection}>
          <div className={styles.imageContent}>
            <h2>Hungry?</h2>
            <p>Order your favorite food now!</p>
            <div className={styles.foodEmoji}>🍕🍔🍜</div>
          </div>
        </div>
      </div>
    </div>
  )
}
