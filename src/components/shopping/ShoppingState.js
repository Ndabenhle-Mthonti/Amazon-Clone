/**
 * SHOPPING STATE
 * --------------
 * Wraps the entire app (see index.js) and provides the SHOPPING BASKET
 * to any child component through ShoppingContext.
 *
 * Think of it as a "global basket" that Product, Header, CheckOut,
 * SubTotal, and Payment can all read and update.
 */

import { useReducer } from 'react'
import ShoppingContext from './ShoppingContext'
import { shoppingReducer } from './ShoppingReducer'
import { getBasketSubtotalAmount } from '../../utils/priceHelpers'

export function ShoppingState(props) {
  // basket = array of products user added
  // user = reserved for future use (could store logged-in shopper)
  const initialState = { basket: [], user: null }

  const [state, dispatch] = useReducer(shoppingReducer, initialState)

  /** Returns HOW MANY items (used for basket icon count in Header) */
  function getBasketTotal(basket) {
    return basket.length
  }

  /**
   * Returns HOW MUCH MONEY (total price).
   * Used on checkout (SubTotal) so user sees amount before paying.
   */
  function getBasketSubtotal(basket) {
    return getBasketSubtotalAmount(basket)
  }

  /** Add one product object to the basket */
  function addToBasket(item) {
    dispatch({
      type: 'ADD_TO_BASKET',
      payload: item,
    })
  }

  /** Remove one item by its index in the basket array */
  function removeFromBasket(index) {
    dispatch({
      type: 'REMOVE_FROM_BASKET',
      payload: index,
    })
  }

  /** Empty the basket (called after payment succeeds) */
  function clearBasket() {
    dispatch({
      type: 'CLEAR_BASKET',
    })
  }

  // All functions and data passed down through Context
  const value = {
    basket: state.basket,
    user: state.user,
    getBasketTotal: getBasketTotal,
    getBasketSubtotal: getBasketSubtotal,
    addToBasket: addToBasket,
    removeFromBasket: removeFromBasket,
    clearBasket: clearBasket,
  }

  return (
    <ShoppingContext.Provider value={value}>
      {props.children}
    </ShoppingContext.Provider>
  )
}
