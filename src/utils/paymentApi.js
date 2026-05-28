/**
 * PAYMENT API HELPER
 * ------------------
 * Calls the backend, which asks Stripe to create a PaymentIntent.
 * Stripe returns clientSecret – Payment.js uses it with confirmCardPayment().
 *
 * Backend options (same URL path on both):
 *   - Local:     server/index.js          (npm run server)
 *   - Cloud:     functions/index.js       (Firebase deploy)
 */

import axios from '../components/Axios'

/**
 * @param {number} total – order total in Rand (e.g. 1599.00)
 * @returns {Promise} axios response with data.clientSecret from Stripe
 */
export function createPaymentIntent(total) {
  return axios.post('/payment/create-payment-intent', {
    total: total,
  })
}
