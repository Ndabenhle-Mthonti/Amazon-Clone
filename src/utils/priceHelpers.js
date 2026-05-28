/**
 * PRICE HELPERS
 * -------------
 * Product prices in this app are stored as TEXT (strings), for example:
 *   "R1 599,00"  or  "R849.00"
 *
 * To ADD prices together we must:
 *   1. Convert each string to a number (priceToNumber)
 *   2. Add the numbers (getBasketSubtotalAmount)
 *   3. Show the result nicely on screen (formatRand)
 *
 * Used by: SubTotal.js (checkout sidebar) and Payment.js (order summary)
 */

/**
 * Turn one price string into a number.
 * Example: "R1 599,00" → 1599
 * Example: " R849.00 " → 849
 */
export function priceToNumber(priceString) {
  // Step 1: Remove R, spaces, and any letter – keep 0-9 , .
  const cleaned = String(priceString).replace(/[^0-9.,]/g, '')

  // Step 2: In SA prices, comma often means decimal (1599,00 = 1599.00)
  const withDot = cleaned.replace(',', '.')

  // Step 3: parseFloat turns "1599.00" into the number 1599
  const amount = parseFloat(withDot)

  // If parsing fails, treat as 0 so the app does not crash
  if (isNaN(amount)) {
    return 0
  }

  return amount
}

/**
 * Turn a number back into text for the user to read.
 * Example: 1599 → "R 1599.00"
 */
export function formatRand(amount) {
  // toFixed(2) always shows 2 decimal places
  return 'R ' + amount.toFixed(2)
}

/**
 * Loop through every item in the basket and add all prices.
 * basket is an array of objects: [{ id, title, price, ... }, ...]
 */
export function getBasketSubtotalAmount(basket) {
  let total = 0

  for (let i = 0; i < basket.length; i++) {
    const itemPrice = priceToNumber(basket[i].price)
    total = total + itemPrice
  }

  return total
}
