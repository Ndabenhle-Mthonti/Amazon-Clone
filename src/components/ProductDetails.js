/**
 * PRODUCTDETAILS.JS – Single product page (route: /products/:id)
 * --------------------------------------------------------------
 * useParams() reads :id from the URL (e.g. /products/3 → id is "3").
 * Placeholder UI for now; you could load one product by id from Firebase
 * or an API and show full description, reviews, and Add to Basket.
 */

import React from 'react'
import { useParams } from 'react-router-dom'

function ProductDetails() {
  // :id comes from App.js <Route path="/products/:id" ... />
  const params = useParams()

  return (
    <div>
      <h1>Product Details Page</h1>
      {/* Shows which product id was requested – replace with real product data */}
      <p>Product id from URL: {params.id}</p>
    </div>
  )
}

export default ProductDetails