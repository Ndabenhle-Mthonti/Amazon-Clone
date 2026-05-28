/**
 * CHECKOUT PAGE (/checkout)
 * -------------------------
 * User reviews their basket before going to payment.
 *
 * Layout:
 *   LEFT  – list of products (CheckOutProduct for each item)
 *   RIGHT – SubTotal box (item count + money total + "Proceed to Checkout")
 *
 * If basket is empty, we show a friendly message instead.
 */

import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import ShoppingContext from './shopping/ShoppingContext'
import SubTotal from './SubTotal'
import './CheckOut.css'

/**
 * ONE row in the basket list (image, title, price, Remove button).
 * props.index = position in basket array (needed for removeFromBasket).
 */
function CheckOutProduct(props) {
  const shop = useContext(ShoppingContext)

  function removeItem() {
    // Remove this specific row (by index, not only by product id)
    shop.removeFromBasket(props.index)
  }

  return (
    <div className="checkout_product">
      <img
        className="checkout_product_image"
        src={props.image}
        alt={props.title}
      />
      <div className="checkout_product_info">
        <p className="checkout_product_title">{props.title}</p>
        <p className="checkout_product_price">{props.price}</p>
        <button type="button" className="checkout_removeButton" onClick={removeItem}>
          Remove from basket
        </button>
      </div>
    </div>
  )
}

function CheckOut() {
  const shop = useContext(ShoppingContext)
  const basket = shop.basket
  const itemCount = basket.length

  // --- Empty basket screen ---
  if (itemCount === 0) {
    return (
      <div className="checkout">
        <h2 className="checkout_emptyTitle">Your Amazon Basket is empty</h2>
        <p className="checkout_emptyText">
          Your shopping basket is waiting. Give it purpose – fill it with books,
          electronics, videos, etc.
        </p>
        <Link to="/home" className="checkout_continueButton">
          Continue shopping
        </Link>
      </div>
    )
  }

  // --- Basket has items ---
  return (
    <div className="checkout">
      <h1 className="checkout_title">Checkout</h1>

      <div className="checkout_layout">
        {/* Left: every product in the basket */}
        <div className="checkout_left">
          <h2 className="checkout_sectionTitle">Shopping Basket</h2>

          {basket.map(function (item, index) {
            return (
              <CheckOutProduct
                key={item.id + '-' + index}
                index={index}
                id={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
              />
            )
          })}
        </div>

        {/* Right: subtotal + Proceed to Checkout → /payment */}
        <div className="checkout_right">
          <SubTotal />
        </div>
      </div>
    </div>
  )
}

export default CheckOut
