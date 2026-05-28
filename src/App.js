/**
 * APP.JS – Main application component
 * ---------------------------------
 * SHOPPING FLOW:
 *   Home → Add to Basket → /checkout → SubTotal → /payment (Stripe) → /orders (Firestore)
 *
 * STRIPE:
 *   loadStripe uses REACT_APP_STRIPE_PUBLISHABLE_KEY from .env.local
 *   Payment page is wrapped in <Elements> so CardElement works.
 *
 * AUTH: Firebase onAuthStateChanged updates isLoggedIn for Header.
 */

import './App.css'
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Products from './components/Products'
import Home from './components/Home'
import Header from './components/layout/Header'
import ProductDetails from './components/ProductDetails'
import Login from './components/Login'
import NotFound from './components/NotFound'
import CheckOut from './components/CheckOut'
import Payment from './components/Payment'
import Orders from './components/Orders'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import AuthContext from './components/layout/context/AuthContext'
import { auth } from './firebase'

// Publishable key (pk_test_...) must be from the SAME Stripe account as STRIPE_SECRET_KEY in server/.env
const stripePublishableKey = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY

if (!stripePublishableKey) {
  console.warn(
    'Missing REACT_APP_STRIPE_PUBLISHABLE_KEY in .env.local – payments will not work.'
  )
}

const stripePromise = loadStripe(stripePublishableKey || '')

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(function () {
    const unsubscribe = onAuthStateChanged(auth, function (firebaseUser) {
      setUser(firebaseUser)
      setIsLoggedIn(!!firebaseUser)
    })
    return unsubscribe
  }, [])

  function logout() {
    return signOut(auth)
  }

  const authValue = {
    isLoggedIn: isLoggedIn,
    user: user,
    logout: logout,
  }

  return (
    <div className="app">
      <AuthContext.Provider value={authValue}>
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/checkout" element={<CheckOut />} />
            <Route path="/orders" element={<Orders />} />
            <Route
              path="/payment"
              element={
                <Elements stripe={stripePromise}>
                  <Payment />
                </Elements>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </AuthContext.Provider>
    </div>
  )
}

export default App
