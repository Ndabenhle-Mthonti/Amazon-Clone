/**
 * HOME.JS – Landing page (route: /home)
 * ------------------------------------
 * Shows a full-width hero banner image, then the product grid below.
 * Products.js renders each Product card; "Add to Basket" updates ShoppingContext.
 */

import React from 'react'
import './Home.css'
import Products from './Products'

const Home = () => {
  return (
    <div className="home">
      {/* Hero banner – decorative image only, not clickable */}
      <div className="home_container">
        <img
          className="home_heroImg"
          src="https://m.media-amazon.com/images/I/71ozDzBc3zL._SX3000_.jpg"
          alt="Welcome banner"
        />
      </div>

      {/* Product rows – same grid also used on /products route via Products component */}
      <section className="home_content" aria-label="Featured products">
        <Products />
      </section>
    </div>
  )
}

export default Home
