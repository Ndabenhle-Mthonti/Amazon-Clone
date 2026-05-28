/**
 * SHOPPING REDUCER
 * ----------------
 * A "reducer" is a function that takes the CURRENT basket state
 * and an ACTION (what the user did), then returns the NEW state.
 *
 * We never change state directly – we always return a new copy.
 * That is how React knows to re-render the screen.
 */

export function shoppingReducer(state, action) {
  // ----- ADD TO BASKET -----
  if (action.type === 'ADD_TO_BASKET') {
    return {
      ...state, // copy user and other fields
      // spread old basket, then add new item at the end
      basket: [...state.basket, action.payload],
    }
  }

  // ----- CLEAR BASKET (after successful payment) -----
  if (action.type === 'CLEAR_BASKET') {
    return {
      ...state,
      basket: [],
    }
  }

  // ----- REMOVE FROM BASKET -----
  // payload = index number (0, 1, 2...) of the row to remove
  if (action.type === 'REMOVE_FROM_BASKET') {
    const newBasket = []

    for (let i = 0; i < state.basket.length; i++) {
      if (i !== action.payload) {
        newBasket.push(state.basket[i])
      }
    }

    return {
      ...state,
      basket: newBasket,
    }
  }

  // Unknown action – return state unchanged
  return state
}
