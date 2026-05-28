/**
 * LOGIN PAGE (/login)
 * -------------------
 * Firebase Authentication with email + password.
 * After success, App.js hears the login via onAuthStateChanged
 * and Header shows "Sign Out".
 */

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../firebase'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  function signIn(event) {
    event.preventDefault()
    setError('')

    signInWithEmailAndPassword(auth, email, password)
      .then(function () {
        navigate('/home')
      })
      .catch(function (err) {
        setError(err.message)
      })
  }

  function createAccount() {
    setError('')

    createUserWithEmailAndPassword(auth, email, password)
      .then(function () {
        navigate('/home')
      })
      .catch(function (err) {
        setError(err.message)
      })
  }

  return (
    <div className="login">
      <Link to="/home">
        <img
          className="login_logo"
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon logo"
        />
      </Link>

      <div className="login_container">
        <h1>Sign-In</h1>

        {error !== '' && <p className="login_error">{error}</p>}

        <form onSubmit={signIn}>
          <h5>Email</h5>
          <input
            type="email"
            value={email}
            onChange={function (e) {
              setEmail(e.target.value)
            }}
          />

          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={function (e) {
              setPassword(e.target.value)
            }}
          />

          <button type="submit" className="login_signInButton">
            Sign In
          </button>
        </form>

        <p className="login_text">
          By continuing, you agree to Amazon&apos;s Conditions of Use and Privacy
          Notice.
        </p>

        <p className="login_text">Need help?</p>

        <hr className="login_line" />

        <p className="login_text">New to Amazon?</p>

        <button
          type="button"
          className="login_registerButton"
          onClick={createAccount}
        >
          Create your Amazon account
        </button>
      </div>
    </div>
  )
}

export default Login
