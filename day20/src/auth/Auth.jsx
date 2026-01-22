import React, { useState } from 'react'
import styles from './Auth.module.css'

export default function Auth({ setShowAuth }) {
  const [isLogin, setIsLogin] = useState(true)
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: ''
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleLoginChange = (e) => {
    const { name, value } = e.target
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSignupChange = (e) => {
    const { name, value } = e.target
    setSignupData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    console.log('Login:', loginData)
    alert('Login successful!')
  }

  const handleSignupSubmit = (e) => {
    e.preventDefault()
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    console.log('Signup:', signupData)
    alert('Account created successfully!')
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => setShowAuth(false)}>← Back to Home</button>
      <div className={styles.authWrapper}>
        <div className={styles.imageSection}>
          <div className={styles.imageContent}>
            <h2>{isLogin ? 'Welcome Back!' : 'Join Us!'}</h2>
            <p>{isLogin ? 'Order your favorite food now!' : 'Get delicious food delivered to your door'}</p>
            <div className={styles.foodEmoji}>{isLogin ? '🍕🍔🍜' : '🍜🍝🍱'}</div>
          </div>
        </div>

        <div className={styles.authBox}>
          <div className={styles.logoSection}>
            <h1 className={styles.logo}>🍽️ FoodHub</h1>
          </div>

          {/* Toggle Buttons */}
          <div className={styles.toggleContainer}>
            <button
              className={`${styles.toggleBtn} ${isLogin ? styles.active : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Sign In
            </button>
            <button
              className={`${styles.toggleBtn} ${!isLogin ? styles.active : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          {/* Login Form */}
          {isLogin && (
            <form onSubmit={handleLoginSubmit} className={styles.form}>
              <h2 className={styles.subtitle}>Welcome Back!</h2>

              <div className={styles.formGroup}>
                <label htmlFor="loginEmail" className={styles.label}>Email Address</label>
                <input
                  type="email"
                  id="loginEmail"
                  name="email"
                  className={styles.input}
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="loginPassword" className={styles.label}>Password</label>
                <div className={styles.passwordWrapper}>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="loginPassword"
                    name="password"
                    className={styles.input}
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleLoginChange}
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

              <button type="submit" className={styles.submitBtn}>Sign In</button>
            </form>
          )}

          {/* Signup Form */}
          {!isLogin && (
            <form onSubmit={handleSignupSubmit} className={styles.form}>
              <h2 className={styles.subtitle}>Create Your Account</h2>

              <div className={styles.formGroup}>
                <label htmlFor="fullName" className={styles.label}>Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className={styles.input}
                  placeholder="Enter your full name"
                  value={signupData.fullName}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="signupEmail" className={styles.label}>Email Address</label>
                <input
                  type="email"
                  id="signupEmail"
                  name="email"
                  className={styles.input}
                  placeholder="Enter your email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone" className={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className={styles.input}
                  placeholder="Enter your phone number"
                  value={signupData.phone}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="address" className={styles.label}>Delivery Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  className={styles.input}
                  placeholder="Enter your delivery address"
                  value={signupData.address}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="signupPassword" className={styles.label}>Password</label>
                <div className={styles.passwordWrapper}>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="signupPassword"
                    name="password"
                    className={styles.input}
                    placeholder="Create a password"
                    value={signupData.password}
                    onChange={handleSignupChange}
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

              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  className={styles.input}
                  placeholder="Confirm your password"
                  value={signupData.confirmPassword}
                  onChange={handleSignupChange}
                  required
                />
              </div>

              <div className={styles.terms}>
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">I agree to the Terms & Conditions</label>
              </div>

              <button type="submit" className={styles.submitBtn}>Create Account</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
