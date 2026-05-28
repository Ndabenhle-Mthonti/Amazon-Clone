/**
 * HEADER – Top navigation bar on every page
 * -----------------------------------------
 * Uses two Context Consumers (nested):
 *   AuthContext     → is user logged in? Sign in / Sign out
 *   ShoppingContext → basket count, link to /checkout
 */

import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Header.css'
import AuthContext from './context/AuthContext'
import ShoppingContext from '../shopping/ShoppingContext'

function Header() {
  return (
    <AuthContext.Consumer>
      {(authCtx) => {
        return (
          <ShoppingContext.Consumer>
            {(shop) => {
              const basketCount = shop.basket.length

              function signOutHandler() {
                authCtx.logout()
              }

              return (
                <header className="header">
                  <div className="header__inner">
                    <NavLink to="/home" className="header__logo-link" end>
                      <img
                        className="header__logo"
                        src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
                        alt="Amazon logo"
                      />
                    </NavLink>

                    <div className="header__search" role="search">
                      <input
                        type="search"
                        className="header__search-input"
                        placeholder="Search Amazon"
                        aria-label="Search Amazon"
                      />
                      <button
                        type="button"
                        className="header__search-btn"
                        aria-label="Search"
                      >
                        <span className="material-symbols-outlined">search</span>
                      </button>
                    </div>

                    {authCtx.isLoggedIn ? (
                      <div className="header_option">
                        <span className="header_optionOne">Hello</span>
                        <span className="header_optionTwo">Account</span>
                        <button
                          type="button"
                          className="header_logoutButton"
                          onClick={signOutHandler}
                        >
                          Sign Out
                        </button>
                      </div>
                    ) : (
                      <Link to="/login" className="header_option">
                        <span className="header_optionOne">Hello</span>
                        <span className="header_optionTwo">Sign in</span>
                        <span className="header_optionThree">Account & Lists</span>
                      </Link>
                    )}

                    <Link to="/orders" className="header_option">
                      <span className="header_optionOne">Returns</span>
                      <span className="header_optionTwo">& Orders</span>
                    </Link>

                    {/* Click basket → checkout page to see items + subtotal */}
                    <Link to="/checkout" className="header_optionBasket">
                      <span className="material-symbols-outlined">
                        shopping_basket
                      </span>
                      <span className="header_basketCount">{basketCount}</span>
                    </Link>
                  </div>
                </header>
              )
            }}
          </ShoppingContext.Consumer>
        )
      }}
    </AuthContext.Consumer>
  )
}

export default Header
