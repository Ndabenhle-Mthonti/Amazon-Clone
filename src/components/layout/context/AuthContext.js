/**
 * AUTH CONTEXT
 * ------------
 * Shares login state from App.js to Header (and any other component).
 * Values: isLoggedIn, user, logout
 */

import { createContext } from 'react'

const AuthContext = createContext({
  isLoggedIn: false,
  user: null,
  logout: function () {},
})

export default AuthContext
