/**
 * ORDERS PAGE (/orders)
 * ---------------------
 * Shows past orders saved in Firebase Firestore (orderService.js).
 *
 * User must be signed in – we load orders where userId matches their Firebase uid.
 * Orders are created in Payment.js after Stripe payment succeeds.
 */

import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AuthContext from './layout/context/AuthContext'
import { getOrdersForUser } from '../utils/orderService'
import { formatRand } from '../utils/priceHelpers'
import './Orders.css'

function Orders() {
  const auth = useContext(AuthContext)

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load orders when page opens (only if user is logged in)
  useEffect(
    function () {
      if (!auth.isLoggedIn || !auth.user) {
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      getOrdersForUser(auth.user.uid)
        .then(function (orderList) {
          setOrders(orderList)
        })
        .catch(function (err) {
          setError(err.message || 'Could not load orders.')
        })
        .finally(function () {
          setLoading(false)
        })
    },
    [auth.isLoggedIn, auth.user]
  )

  // Not signed in – ask user to log in first
  if (!auth.isLoggedIn) {
    return (
      <div className="orders">
        <h1 className="orders_title">Your Orders</h1>
        <p className="orders_message">Please sign in to view your order history.</p>
        <Link to="/login" className="orders_linkButton">
          Sign in
        </Link>
      </div>
    )
  }

  return (
    <div className="orders">
      <h1 className="orders_title">Your Orders</h1>
      <p className="orders_subtitle">
        Hello {auth.user.email} – here are your past orders from Firebase.
      </p>

      {loading && <p className="orders_message">Loading orders…</p>}

      {error && (
        <p className="orders_error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && orders.length === 0 && (
        <p className="orders_message">
          You have no orders yet.{' '}
          <Link to="/home" className="orders_inlineLink">
            Start shopping
          </Link>
        </p>
      )}

      {!loading && orders.length > 0 && (
        <ul className="orders_list">
          {orders.map(function (order) {
            const orderDate = order.createdAt
              ? new Date(order.createdAt).toLocaleString()
              : 'Unknown date'

            return (
              <li key={order.id} className="orders_card">
                <div className="orders_cardHeader">
                  <div>
                    <p className="orders_orderId">Order #{order.id.slice(0, 8)}</p>
                    <p className="orders_date">Placed: {orderDate}</p>
                  </div>
                  <p className="orders_total">
                    Total: <strong>{formatRand(order.orderTotal)}</strong>
                  </p>
                </div>

                <p className="orders_status">Status: {order.status || 'paid'}</p>

                {order.delivery && (
                  <p className="orders_address">
                    Deliver to: {order.delivery.fullName},{' '}
                    {order.delivery.street}, {order.delivery.city}{' '}
                    {order.delivery.postal}
                  </p>
                )}

                <ul className="orders_items">
                  {order.items &&
                    order.items.map(function (item, index) {
                      return (
                        <li key={item.id + '-' + index}>
                          {item.title} – {item.price}
                        </li>
                      )
                    })}
                </ul>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default Orders
