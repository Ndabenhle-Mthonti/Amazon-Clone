/**
 * ORDER SERVICE – save and load orders in Firebase Firestore
 * ----------------------------------------------------------
 * Firestore is a cloud database. We use one collection called "orders".
 * Each document = one completed order (after Stripe payment succeeds).
 *
 * Collection: orders
 *   userId              – Firebase Auth uid (links order to a user)
 *   userEmail           – shopper email (optional, for display)
 *   items               – array of products from the basket
 *   orderTotal          – number (Rand)
 *   delivery / billing  – address objects from Payment.js
 *   stripePaymentIntentId – Stripe payment id (proof of payment)
 *   status              – e.g. "paid"
 *   createdAt           – when the order was placed (ISO date string)
 */

import { addDoc, collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase'

/**
 * Save a new order to Firestore after payment succeeds.
 * Returns a Promise that resolves to the new document id.
 */
export function saveOrder(orderData) {
  const orderToSave = {
    userId: orderData.userId,
    userEmail: orderData.userEmail || '',
    items: orderData.items,
    orderTotal: orderData.orderTotal,
    delivery: orderData.delivery,
    billing: orderData.billing,
    stripePaymentIntentId: orderData.stripePaymentIntentId,
    status: 'paid',
    createdAt: new Date().toISOString(),
  }

  return addDoc(collection(db, 'orders'), orderToSave).then(function (docRef) {
    return docRef.id
  })
}

/**
 * Load all orders for one user (newest first).
 * Used on the Orders page when user is signed in.
 */
export function getOrdersForUser(userId) {
  const ordersQuery = query(collection(db, 'orders'), where('userId', '==', userId))

  return getDocs(ordersQuery).then(function (snapshot) {
    const orders = []

    snapshot.forEach(function (doc) {
      orders.push({
        id: doc.id,
        ...doc.data(),
      })
    })

    // Sort newest first (beginner-friendly – no Firestore index needed)
    orders.sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt)
    })

    return orders
  })
}
