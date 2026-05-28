/**
 * PAYMENT ADDRESS HELPERS
 * -----------------------
 * Stripe needs a 2-letter country code (e.g. "ZA"), not "South Africa".
 * We also trim postal codes so spaces do not cause "incomplete" errors.
 */

/**
 * Turn user input into a Stripe country code (ISO 2 letters).
 * Examples: "ZA" → "ZA", "South Africa" → "ZA"
 */
export function toCountryCode(countryInput) {
  const value = String(countryInput || '').trim()

  if (value.length === 2) {
    return value.toUpperCase()
  }

  const lower = value.toLowerCase()

  if (lower === 'south africa' || lower === 'sa') {
    return 'ZA'
  }

  // Default for this app (prices are in Rand)
  return 'ZA'
}

/**
 * Clean postal code before sending to Stripe.
 */
export function cleanPostalCode(postalInput) {
  return String(postalInput || '').trim()
}
