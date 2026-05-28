/**
 * SUBTOTAL COMPONENT
 * ------------------
 * Shown on the RIGHT side of the /checkout page (inside CheckOut.js).
 *
 * The user MUST see how much they will pay BEFORE clicking
 * "Proceed to Checkout" – that is the main job of this component.
 *
 * Flow:
 *   1. Read basket from ShoppingContext
 *   2. Count items + calculate money total (getBasketSubtotal)
 *   3. Display subtotal in large text
 *   4. Button sends user to /payment
 */

import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import ShoppingContext from './shopping/ShoppingContext'
import { formatRand } from '../utils/priceHelpers'
import './SubTotal.css'

function SubTotal() {
  // shop = { basket, addToBasket, removeFromBasket, getBasketSubtotal, ... }
  const shop = useContext(ShoppingContext)

  // useNavigate() changes the URL without reloading the whole page
  const navigate = useNavigate()

  const basket = shop.basket
  const itemCount = basket.length

  // Money total (number) – e.g. 2448.1
  const subtotalAmount = shop.getBasketSubtotal(basket)

  // Text for screen – e.g. "R 2448.10"
  const subtotalText = formatRand(subtotalAmount)

  // User clicked "Proceed to Checkout" → go to payment page
  function proceedToCheckout() {
    navigate('/payment')
  }

  return (
    <div className="subtotal">
      {/* How many products */}
      <p className="subtotal_items">
        Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):
      </p>

      {/* How much money – this is what the user pays (before shipping/tax in a real store) */}
      <p className="subtotal_amount">{subtotalText}</p>

      <label className="subtotal_gift">
        <input type="checkbox" /> This order contains a gift
      </label>

      <button
        type="button"
        className="subtotal_button"
        onClick={proceedToCheckout}
      >
        Proceed to Checkout
      </button>

      <p className="subtotal_note">
        Demo only – no real payment is charged.
      </p>
    </div>
  )
}

export default SubTotal
