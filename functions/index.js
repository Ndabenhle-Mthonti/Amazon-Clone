/**
 * FIREBASE CLOUD FUNCTIONS – Payment API
 * --------------------------------------
 * Same job as server/index.js: create a Stripe PaymentIntent and return clientSecret.
 *
 * React calls: POST /payment/create-payment-intent  { "total": 1599.00 }
 * Response:    { "clientSecret": "pi_xxx_secret_xxx" }  ← from Stripe
 *
 * Local emulator: functions/.env with STRIPE_SECRET_KEY
 * Production:      firebase functions:secrets:set STRIPE_SECRET_KEY (Blaze plan)
 */

const path = require('path')

if (!process.env.STRIPE_SECRET_KEY) {
  require('dotenv').config({ path: path.join(__dirname, '.env') })
}

const { onRequest } = require('firebase-functions/v2/https')
const stripeLib = require('stripe')

exports.createPaymentIntent = onRequest(
  {
    cors: true,
    secrets: ['STRIPE_SECRET_KEY'],
  },
  async function (req, res) {
    if (req.method === 'OPTIONS') {
      res.status(204).send('')
      return
    }

    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Use POST' })
      return
    }

    const secretKey = process.env.STRIPE_SECRET_KEY
    if (!secretKey) {
      res.status(500).json({
        error: 'Missing STRIPE_SECRET_KEY. Add functions/.env or Firebase secret.',
      })
      return
    }

    const total = Number(req.body && req.body.total)
    if (!total || total <= 0) {
      res.status(400).json({ error: 'Invalid total amount' })
      return
    }

    try {
      const stripe = stripeLib(secretKey)

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(total * 100),
        currency: 'zar',
      })

      if (!paymentIntent.client_secret) {
        res.status(500).json({ error: 'Stripe did not return a client secret' })
        return
      }

      res.status(200).json({
        clientSecret: paymentIntent.client_secret,
      })
    } catch (err) {
      console.error('Stripe error:', err.message)
      res.status(500).json({ error: err.message })
    }
  }
)
