/**
 * INDEX.JS – Entry point of the React app
 * ---------------------------------------
 * This file runs FIRST when the browser loads the site.
 *
 * Wrapper order (outside → inside):
 *   BrowserRouter  → enables routes (/home, /checkout, /payment)
 *   ShoppingState  → provides basket to whole app
 *   App            → routes + auth + pages
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'
import reportWebVitals from './reportWebVitals'
import { BrowserRouter } from 'react-router-dom'
import { ShoppingState } from './components/shopping/ShoppingState'

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <BrowserRouter>
    <ShoppingState>
      <App />
    </ShoppingState>
  </BrowserRouter>
)

reportWebVitals()
