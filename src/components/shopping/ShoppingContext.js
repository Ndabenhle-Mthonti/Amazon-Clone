/**
 * SHOPPING CONTEXT
 * ----------------
 * createContext() makes a "pipe" for basket data.
 * ShoppingState.js provides the real values.
 * Product, Header, CheckOut, SubTotal, Payment consume them.
 */

import { createContext } from 'react'

const ShoppingContext = createContext({
  basket: [],
  user: null,
  addToBasket: function () {},
  removeFromBasket: function () {},
  getBasketTotal: function () {
    return 0
  },
  getBasketSubtotal: function () {
    return 0
  },
})

export default ShoppingContext
