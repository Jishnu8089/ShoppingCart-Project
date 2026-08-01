import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Login() {
    const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: true,
  })
  const[message , setMessage] = useState('')
  const handleChange = () =>{

  }

  const handleSubmit = () =>{

  }




  return (
      <section className="login-page">
      <div className="login-intro">
        
        <h1>Welcome back to Shopping Cart</h1>
        <p>
          Sign in to keep your cart handy and get back to browsing 
        </p>
        <Link to="/products" className="secondary-button">
          Browse Products
        </Link>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h2>Login</h2>
          <p>Use your Shopping Cart account details.</p>
        </div>

        <label>
          Email address
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="user@gmail.com"
            
            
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

export default Login;
