/**
 * PRODUCT CARD
 * ------------
 * One product on the home page product grid.
 * Parent: Products.js passes id, image, title, rating, price as props.
 *
 * "Add to Basket" calls shop.addToBasket() which updates global basket state.
 */

import React, { useContext } from 'react'
import './Product.css'
import ShoppingContext from './shopping/ShoppingContext'

function Product(props) {
  const shop = useContext(ShoppingContext)

  const { id, image, title, rating, price } = props

  function addToBasketHandler() {
    // Save whole product info so checkout can show image, title, price later
    shop.addToBasket({ id, image, title, rating, price })
  }

  return (
    <div className="product" data-product-id={id}>
      <img src={image} alt={title} />
      <div className="product-info">
        <p>{title}</p>

        {/* rating is a number like 4 – we draw that many star emojis */}
        <div className="product_rating">
          {Array.from({ length: Number(rating) || 0 }).map(function (_, i) {
            return (
              <span key={i} role="img" aria-label="star">
                ⭐
              </span>
            )
          })}
        </div>

        <div>
          <p className="product_price">{price}</p>
        </div>

        <button
          type="button"
          className="product_button"
          onClick={addToBasketHandler}
        >
          Add to Basket
        </button>
      </div>
    </div>
  )
}

export default Product
