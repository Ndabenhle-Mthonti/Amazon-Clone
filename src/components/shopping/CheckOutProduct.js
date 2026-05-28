/**
 * LEGACY FILE – NOT USED IN THE APP
 * ---------------------------------
 * Checkout UI lives in ../CheckOut.js (CheckOutProduct row + SubTotal).
 * This file has broken references (user, basket, wrong CheckOut import).
 * Kept for reference only; safe to delete when cleaning the project.
 */

import './CheckOutProduct.css'
import React, {useContext} from 'react'
import ShoppingContext from './ShoppingContext'
import CheckOut from '../CheckOut'

const CheckOutProduct = () => {
  return (
    <div className='checkout_product'>
        <div className='checkout_left'>
            <img className='checkout_ad' src=''  alt=""/>

        </div>
        <div>
            <h3>Hello, {user?.email}</h3>
            <h2 className='checkout_title'>Your Shopping Basket</h2>


           {basket.map(item =>(<CheckOut id={item.id} title ={item.title} image={item.image}  price={item.price} />))} 
        </div>

        <div className='chec'>
        
        </div>
    </div>
    
  )
}

export default CheckOutProduct