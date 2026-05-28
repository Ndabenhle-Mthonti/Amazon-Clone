import React from 'react'
import Product from './Product'
import './Products.css'

const Products = () => {
  return (
    <>
      <div className="products_row">
        <Product
          id="1"
          title="Seagate Expansion External Hard Drive, 2.5-Inch Portable Storage (2TB)"
          rating={4}
          price="R1 599,00"
          image="https://m.media-amazon.com/images/I/814SDu24dnL._AC_SY300_SX300_QL70_ML2_.jpg"
        />
        <Product
          id="2"
          title="Belkin 108W GaN USB Charging Station for Multiple Devices, 2 USB Type C and 2 USB A Fast Desktop Charger Dock Hub for MacBook, Pro, Air, iPhone, Pro, Max, Mini, iPad Pro, Air, Galaxy and More"
          rating={5}
          price="R849.00"
          image="https://m.media-amazon.com/images/I/31rfRkHl8RL._AC_SY355_.jpg"
        />
        <Product
          id="3"
          title="Amazon Basics Single Computer Monitor Stand Height Adjustable Desk Arm Mount, Steel, 76.2 CM, Black"
          rating={5}
          price="R231.00"
          image="https://m.media-amazon.com/images/I/51b30XjHGbL._AC_SX679_.jpg"
        />
        <Product
          id="4"
          title="Redragon Pollux Mechanical Wired Gaming Keyboard"
          rating={4}
          price="R539.10"
          image="https://m.media-amazon.com/images/I/41ZgSXG5OjL._AC_SY450_.jpg"
        />
      </div>

      <div className="products_row">
        <Product
          id="5"
          title="Zama Zama: Inside the Illicit Mining Underworld"
          rating={5}
          price="R340.00"
          image="https://m.media-amazon.com/images/I/51NKrJyOfgL._SY425_.jpg"
        />
        <Product
          id="6"
          title="Start With Yourself: A New Vision for Work & Life"
          rating={5}
          price="R249.00"
          image="https://m.media-amazon.com/images/I/71OBf1c91FL._SY425_.jpg"
        />
        <Product
          id="7"
          title="Risk and Reward: How to handle market volatility and build long-term wealth"
          rating={5}
          price="R357.00"
          image="https://m.media-amazon.com/images/I/91g+3Kg9rgL._SY425_.jpg"
        />
        <Product
          id="8"
          title="Betrayal: Power, Deceit and the Fight for the Future of the Royal Family - The No.1 Sunday Times Bestseller"
          rating={4}
          price="R324.00"
          image="https://m.media-amazon.com/images/I/41ezDxVHQ4L._SY445_SX342_ML2_.jpg"
        />
      </div>

      <div className="products_row">
        <Product
          id="9"
          title="USN Creatine Monohydrate Powder | 300g - 60 Servings | 5g Pure Creatine Per Serving | Unflavoured, Mixes Instantly | Supports Strength, Muscle Growth & Exercise Performance | Vegan & Keto Friendly"
          rating={5}
          price="R209.30"
          image="https://m.media-amazon.com/images/I/71J3uXIva7L._AC_SX425_.jpg"
        />
        <Product
          id="10"
          title="SSA Supplements Creatine Supreme Monohydrate 500g"
          rating={5}
          price="R311.92"
          image="https://m.media-amazon.com/images/I/61maxhxaR3L._AC_SX425_.jpg"
        />
        <Product
          id="11"
          title="USN Qhush Hyperdrive Super Heat Pre-Workout Powder 210 g"
          rating={5}
          price="R226.99"
          image="https://m.media-amazon.com/images/I/61NWu0hqPQL._AC_SX425_.jpg"
        />
        <Product
          id="12"
          title="SSA Supplements Rhino Black 90 caps"
          rating={3}
          price="R199.90"
          image="https://m.media-amazon.com/images/I/61UMcgDlbhL._AC_SX425_.jpg"
        />
      </div>

      <div className="products_row">
        <Product
          id="13"
          title="Redragon M808-WT Storm 7 Buttons RGB Wired Gaming Mouse, White"
          rating={4}
          price="R299.00"
          image="https://m.media-amazon.com/images/I/61PCwki+5fL._AC_SY355_.jpg"
        />
        <Product
          id="14"
          title="HP Laptop 15.6-inch FHD Intel N-series 8GB RAM 256GB SSD Windows 11 Home - Natural silver"
          rating={5}
          price="R6 270.35"
          image="https://m.media-amazon.com/images/I/610immY8AKL._AC_SL1500_.jpg"
        />
        <Product
          id="15"
          title="18K Gold Plated Stainless Steel Cross Bracelet - Dainty Non-Tarnish Waterproof Bracelet with White Cubic Zirconia Stone - Hypoallergenic Jewellery for Women - Delivered in a Premium Jewellery Gift Box"
          rating={3}
          price="R159.00"
          image="https://m.media-amazon.com/images/I/411QwNSXtTL._AC_SX569_.jpg"
        />
        <Product
          id="16"
          title="Belkin SoundForm Isolate Noise-Cancelling Wireless Headphones, over ear headphones with mic, Bluetooth headphones with 60H playtime, deep bass, CloudCushion ear cups for travel, home, office - Black"
          rating={5}
          price="R519.00"
          image="https://m.media-amazon.com/images/I/61eypo+oinL._AC_SY450_.jpg"
        />
      </div>
    </>
  )
}

export default Products
