import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: true,
  })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { checked, name, type, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.email || !formData.password) {
      setMessage('Please enter your email and password.')
      return
    }

    setMessage('Signed in successfully. Welcome back to Cartly.')
  }

  return (
    <section className="login-page">
      <div className="login-intro">
        <p className="eyebrow">Account Access</p>
        <h1>Welcome back to Cartly.</h1>
        <p>
          Sign in to keep your cart handy, check order details, and get back to
          browsing fresh picks faster.
        </p>
        <Link to="/products" className="secondary-button">
          Browse Products
        </Link>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h2>Login</h2>
          <p>Use your Cartly account details.</p>
        </div>

        <label>
          Email address
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </label>

        <div className="login-options">
          <label className="remember-option">
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
            />
            I agree with all details
          </label>
          <a href="#reset-password">Forgot password?</a>
        </div>

        {message && <p className="login-message">{message}</p>}

        <button type="submit" className="login-button">
          Sign In
        </button>

        <p className="signup-prompt">
          New to Cartly? <a href="#create-account">Create an account</a>
        </p>
      </form>
    </section>
  )
}

export default Login
