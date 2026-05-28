/**
 * AXIOS INSTANCE – talks to the payment backend
 * ---------------------------------------------
 * Chain: Payment.js → paymentApi.js → Axios (this file) → server OR Firebase Function
 *
 * Local:  POST http://localhost:5000/payment/create-payment-intent
 *         (run npm run server in another terminal)
 *
 * Production (Firebase Hosting): set REACT_APP_API_URL= (empty string)
 *   Hosting rewrite sends /payment/create-payment-intent → createPaymentIntent function
 */

import axios from 'axios'

const apiBaseUrl = process.env.REACT_APP_API_URL

const instance = axios.create({
  baseURL: apiBaseUrl === undefined ? 'http://localhost:5000' : apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default instance
