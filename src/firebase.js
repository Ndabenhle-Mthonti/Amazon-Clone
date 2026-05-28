/**
 * FIREBASE SETUP
 * --------------
 * Connects the app to your Firebase project (auth + database).
 *
 * auth – used in Login.js and App.js (sign in / sign out)
 * db   – Firestore database (saves orders after payment – see orderService.js)
 *
 * Keys can come from .env.local (REACT_APP_*) or fallback values below.
 */

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || 'AIzaSyAYXn5MIvcLCfkJ3ivnnG90VafO5bEv5Uw',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || 'clone-8fc7f.firebaseapp.com',
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || 'clone-8fc7f',
  storageBucket:
    process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || 'clone-8fc7f.firebasestorage.app',
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '794138069042',
  appId: process.env.REACT_APP_FIREBASE_APP_ID || '1:794138069042:web:784979b175d7c6ba46942b',
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || 'G-LDTLDRTJ8Q',
}

const firebaseApp = initializeApp(firebaseConfig)
const auth = getAuth(firebaseApp)
const db = getFirestore(firebaseApp)

export { db, auth }
export default firebaseApp
