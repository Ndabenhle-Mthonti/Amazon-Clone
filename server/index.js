/**
 * PAYMENT API (Express + CORS + Stripe)
 * -------------------------------------
 * Runs separately from the React app: npm run server (port 5000).
 * The React app calls this via src/utils/paymentApi.js (same path as Firebase Function).
 *
 * Set STRIPE_SECRET_KEY in server/.env (never put secret keys in React code).
 */

const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const express = require('express')
const cors = require('cors')
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)

const app = express()
const PORT = process.env.PORT || 5000

// Allow requests from Create React App dev server
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
  })
)

app.use(express.json())

app.get('/health', function (req, res) {
  res.json({ ok: true })
})

/**
 * Creates a Stripe PaymentIntent for the checkout total (amount in cents).
 * Body: { total: number } — total in main currency units (e.g. 1599.00 ZAR → pass 159900 cents).
 */
app.post('/payment/create-payment-intent', async function (req, res) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({
      error: 'Missing STRIPE_SECRET_KEY. Add it to server/.env',
    })
  }

  const total = Number(req.body.total)
  if (!total || total <= 0) {
    return res.status(400).json({ error: 'Invalid total amount' })
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100),
      currency: 'zar',
    })

    if (!paymentIntent.client_secret) {
      return res.status(500).json({ error: 'Stripe did not return a client secret' })
    }

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
    })
  } catch (err) {
    console.error('Stripe error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, function () {
  console.log('Payment API listening on http://localhost:' + PORT)
})
