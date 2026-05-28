/**
 * NOTFOUND.JS – 404 catch-all page (route: * in App.js)
 * -----------------------------------------------------
 * Must be the last <Route> in App.js so unknown URLs hit this component.
 * Link sends the user back to the main storefront at /home.
 */

import React from 'react'
import { Link } from 'react-router-dom'
import './NotFound.css'

const NotFound = () => {
  return (
    <div className="not_found">
      <h1>Page not found</h1>
      <p>Sorry, we could not find that page.</p>
      {/* Client-side navigation – no full page reload */}
      <Link to="/home">Go back to Home</Link>
    </div>
  )
}

export default NotFound
