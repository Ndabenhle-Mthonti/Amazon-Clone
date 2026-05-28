/**
 * PAYMENT PAGE (/payment)
 * -----------------------
 * Must render inside <Elements> in App.js (Stripe provider).
 *
 * FLOW when user clicks "Place your order":
 *   1. Validate address fields (HTML required)
 *   2. Call our API (Express locally OR Firebase Function in production)
 *      → get clientSecret from Stripe
 *   3. stripe.confirmCardPayment() with the CardElement
 *   4. On success → save order to Firebase → redirect to /orders (Returns & Orders)
 *
 * Hooks used:
 *   useStripe()   – Stripe.js instance
 *   useElements() – access CardElement
 */

import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js'
import ShoppingContext from './shopping/ShoppingContext'
import AuthContext from './layout/context/AuthContext'
import { formatRand } from '../utils/priceHelpers'
import { createPaymentIntent } from '../utils/paymentApi'
import { cleanPostalCode, toCountryCode } from '../utils/paymentHelpers'
import { saveOrder } from '../utils/orderService'
import './Payment.css'



// Stripe CardElement options
// hidePostalCode: true → we collect postal code in the address form above (not twice)
const cardElementOptions = {
  hidePostalCode: true,
  style: {
    base: {
      fontSize: '16px',
      color: '#0f1111',
      '::placeholder': {
        color: '#879596',
      },
    },
    invalid: {
      color: '#b12704',
    },
  },
}

function Payment() {
  const shop = useContext(ShoppingContext)
  const auth = useContext(AuthContext)
  const navigate = useNavigate()

  // Stripe hooks – only work because App.js wrapped this page in <Elements>
  const stripe = useStripe()
  const elements = useElements()

  const basket = shop.basket
  const itemCount = basket.length
  const orderTotal = shop.getBasketSubtotal(basket)
  const orderTotalText = formatRand(orderTotal)

  // Delivery address state
  const [deliveryFullName, setDeliveryFullName] = useState('')
  const [deliveryStreet, setDeliveryStreet] = useState('')
  const [deliveryCity, setDeliveryCity] = useState('')
  const [deliveryProvince, setDeliveryProvince] = useState('')
  const [deliveryPostal, setDeliveryPostal] = useState('')
  const [deliveryCountry, setDeliveryCountry] = useState('ZA')
  const [deliveryPhone, setDeliveryPhone] = useState('')

  // Billing address state
  const [billingFullName, setBillingFullName] = useState('')
  const [billingStreet, setBillingStreet] = useState('')
  const [billingCity, setBillingCity] = useState('')
  const [billingProvince, setBillingProvince] = useState('')
  const [billingPostal, setBillingPostal] = useState('')
  const [billingCountry, setBillingCountry] = useState('ZA')
  const [sameAsDelivery, setSameAsDelivery] = useState(true)

  // Card – name is a normal input; card number is Stripe CardElement
  const [nameOnCard, setNameOnCard] = useState('')

  // UI while paying
  const [processing, setProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState('')
  

  if (itemCount === 0) {
    return (
      <div className="payment">
        <h1>Nothing to pay for</h1>
        <p>Your basket is empty. Add items before checkout.</p>
        <Link to="/home" className="payment_linkButton">
          Go to Home
        </Link>
      </div>
    )
  }

  /**
   * Place order: server creates PaymentIntent, then Stripe confirms the card.
   */
  function placeOrder(event) {
    event.preventDefault()
    setPaymentError('')

    // Stripe.js still loading
    if (!stripe || !elements) {
      setPaymentError('Payment is still loading. Please wait a moment.')
      return
    }

    const cardElement = elements.getElement(CardElement)
    if (!cardElement) {
      setPaymentError('Card field is not ready.')
      return
    }

    let billingDetails = {
      fullName: billingFullName,
      street: billingStreet,
      city: billingCity,
      province: billingProvince,
      postal: billingPostal,
      country: billingCountry,
    }

    if (sameAsDelivery) {
      billingDetails = {
        fullName: deliveryFullName,
        street: deliveryStreet,
        city: deliveryCity,
        province: deliveryProvince,
        postal: deliveryPostal,
        country: deliveryCountry,
      }
    }

    const deliveryDetails = {
      fullName: deliveryFullName,
      street: deliveryStreet,
      city: deliveryCity,
      province: deliveryProvince,
      postal: deliveryPostal,
      country: deliveryCountry,
      phone: deliveryPhone,
    }

    if (!orderTotal || orderTotal <= 0) {
      setPaymentError('Order total is zero. Check product prices on the checkout page.')
      return
    }

    const postalForStripe = cleanPostalCode(billingDetails.postal)
    if (postalForStripe.length < 4) {
      setPaymentError(
        'Please enter a valid postal code in your address (e.g. 2000 for Johannesburg).'
      )
      return
    }

    setProcessing(true)

    // Step 1: Axios → server/functions → Stripe creates PaymentIntent → clientSecret
    createPaymentIntent(orderTotal)
      .then(function (response) {
        const clientSecret = response.data && response.data.clientSecret

        if (!clientSecret) {
          throw new Error(
            'No clientSecret from server. Run npm run server and check server/.env'
          )
        }

        // Step 2: Stripe.js confirms the card using that clientSecret
        return stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: nameOnCard,
              address: {
                line1: billingDetails.street,
                city: billingDetails.city,
                state: billingDetails.province,
                postal_code: cleanPostalCode(billingDetails.postal),
                country: toCountryCode(billingDetails.country),
              },
            },
          },
        })
      })
      .then(function (result) {
        if (result.error) {
          setPaymentError(result.error.message)
          return
        }

        if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
          const userId = auth.user ? auth.user.uid : 'guest'
          const userEmail = auth.user ? auth.user.email : ''

          // Step 3: save order to Firebase Firestore (orders collection)
          return saveOrder({
            userId: userId,
            userEmail: userEmail,
            items: basket,
            orderTotal: orderTotal,
            delivery: deliveryDetails,
            billing: billingDetails,
            stripePaymentIntentId: result.paymentIntent.id,
          }).then(function (orderId) {
            console.log('Order saved in Firebase:', orderId)

            if (shop.clearBasket) {
              shop.clearBasket()
            }

            // Always go to Returns & Orders so the user can view their order history
            alert('Payment successful! Your order has been saved.')
            navigate('/orders')
          })
        } else {
          setPaymentError('Payment was not completed. Please try again.')
        }
      })
      .catch(function (err) {
        const message =
          (err.response && err.response.data && err.response.data.error) ||
          err.message ||
          'Payment failed. Is the server running? (npm run server)'
        setPaymentError(message)
      })
      .finally(function () {
        setProcessing(false)
      })
  }

  return (
    <div className="payment">
      <h1 className="payment_title">Payment</h1>
      <p className="payment_subtitle">
        Enter your addresses, then pay with card ({itemCount}{' '}
        {itemCount === 1 ? 'item' : 'items'})
      </p>

      {!auth.isLoggedIn && (
        <p className="payment_signInHint">
          Tip: <Link to="/login">Sign in</Link> before paying so your order appears
          on the Orders page.
        </p>
      )}

      <div className="payment_layout">
        <form className="payment_form" onSubmit={placeOrder}>
          <section className="payment_section">
            <h2 className="payment_sectionTitle">1. Delivery address</h2>
            <p className="payment_sectionHint">
              Where should we deliver your order?
            </p>

            <label className="payment_label" htmlFor="deliveryFullName">
              Full name
            </label>
            <input
              id="deliveryFullName"
              type="text"
              value={deliveryFullName}
              onChange={function (e) {
                setDeliveryFullName(e.target.value)
              }}
              required
            />

            <label className="payment_label" htmlFor="deliveryStreet">
              Street address
            </label>
            <input
              id="deliveryStreet"
              type="text"
              value={deliveryStreet}
              onChange={function (e) {
                setDeliveryStreet(e.target.value)
              }}
              required
            />

            <div className="payment_row">
              <div className="payment_rowItem">
                <label className="payment_label" htmlFor="deliveryCity">
                  City
                </label>
                <input
                  id="deliveryCity"
                  type="text"
                  value={deliveryCity}
                  onChange={function (e) {
                    setDeliveryCity(e.target.value)
                  }}
                  required
                />
              </div>
              <div className="payment_rowItem">
                <label className="payment_label" htmlFor="deliveryProvince">
                  Province / State
                </label>
                <input
                  id="deliveryProvince"
                  type="text"
                  value={deliveryProvince}
                  onChange={function (e) {
                    setDeliveryProvince(e.target.value)
                  }}
                  required
                />
              </div>
            </div>

            <div className="payment_row">
              <div className="payment_rowItem">
                <label className="payment_label" htmlFor="deliveryPostal">
                  Postal code
                </label>
                <input
                  id="deliveryPostal"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 2000"
                  minLength={4}
                  maxLength={10}
                  value={deliveryPostal}
                  onChange={function (e) {
                    setDeliveryPostal(e.target.value)
                  }}
                  required
                />
              </div>
              <div className="payment_rowItem">
                <label className="payment_label" htmlFor="deliveryCountry">
                  Country (2 letters, e.g. ZA)
                </label>
                <input
                  id="deliveryCountry"
                  type="text"
                  placeholder="ZA"
                  maxLength={20}
                  value={deliveryCountry}
                  onChange={function (e) {
                    setDeliveryCountry(e.target.value)
                  }}
                  required
                />
              </div>
            </div>

            <label className="payment_label" htmlFor="deliveryPhone">
              Phone number
            </label>
            <input
              id="deliveryPhone"
              type="tel"
              value={deliveryPhone}
              onChange={function (e) {
                setDeliveryPhone(e.target.value)
              }}
              required
            />
          </section>

          <section className="payment_section">
            <h2 className="payment_sectionTitle">2. Billing address</h2>
            <p className="payment_sectionHint">
              Address linked to your payment method.
            </p>

            <label className="payment_checkbox">
              <input
                type="checkbox"
                checked={sameAsDelivery}
                onChange={function (e) {
                  setSameAsDelivery(e.target.checked)
                }}
              />
              Same as delivery address
            </label>

            {!sameAsDelivery && (
              <div className="payment_billingFields">
                <label className="payment_label" htmlFor="billingFullName">
                  Full name
                </label>
                <input
                  id="billingFullName"
                  type="text"
                  value={billingFullName}
                  onChange={function (e) {
                    setBillingFullName(e.target.value)
                  }}
                  required
                />

                <label className="payment_label" htmlFor="billingStreet">
                  Street address
                </label>
                <input
                  id="billingStreet"
                  type="text"
                  value={billingStreet}
                  onChange={function (e) {
                    setBillingStreet(e.target.value)
                  }}
                  required
                />

                <div className="payment_row">
                  <div className="payment_rowItem">
                    <label className="payment_label" htmlFor="billingCity">
                      City
                    </label>
                    <input
                      id="billingCity"
                      type="text"
                      value={billingCity}
                      onChange={function (e) {
                        setBillingCity(e.target.value)
                      }}
                      required
                    />
                  </div>
                  <div className="payment_rowItem">
                    <label className="payment_label" htmlFor="billingProvince">
                      Province / State
                    </label>
                    <input
                      id="billingProvince"
                      type="text"
                      value={billingProvince}
                      onChange={function (e) {
                        setBillingProvince(e.target.value)
                      }}
                      required
                    />
                  </div>
                </div>

                <div className="payment_row">
                  <div className="payment_rowItem">
                    <label className="payment_label" htmlFor="billingPostal">
                      Postal code
                    </label>
                    <input
                      id="billingPostal"
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 2000"
                      minLength={4}
                      maxLength={10}
                      value={billingPostal}
                      onChange={function (e) {
                        setBillingPostal(e.target.value)
                      }}
                      required
                    />
                  </div>
                  <div className="payment_rowItem">
                    <label className="payment_label" htmlFor="billingCountry">
                      Country (2 letters, e.g. ZA)
                    </label>
                    <input
                      id="billingCountry"
                      type="text"
                      placeholder="ZA"
                      maxLength={20}
                      value={billingCountry}
                      onChange={function (e) {
                        setBillingCountry(e.target.value)
                      }}
                      required
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="payment_section">
            <h2 className="payment_sectionTitle">3. Payment method</h2>
            <p className="payment_sectionHint">
              Secured by Stripe. Enter card number, expiry, and CVC below. Postal
              code is taken from your delivery address above. Test card: 4242
              4242 4242 4242.
            </p>

            <label className="payment_label" htmlFor="nameOnCard">
              Name on card
            </label>
            <input
              id="nameOnCard"
              type="text"
              value={nameOnCard}
              onChange={function (e) {
                setNameOnCard(e.target.value)
              }}
              required
            />

            <label className="payment_label">Card details</label>
            <div className="payment_cardElement">
              <CardElement options={cardElementOptions} />
            </div>

            {paymentError && (
              <p className="payment_error" role="alert">
                {paymentError}
              </p>
            )}
          </section>

          <button
            type="submit"
            className="payment_submitButton"
            disabled={!stripe || processing}
          >
            {processing ? 'Processing…' : 'Place your order'}
          </button>
        </form>

        <div className="payment_summary">
          <h2>Order summary</h2>
          <p className="payment_orderTotal">
            Order total: <strong>{orderTotalText}</strong>
          </p>
          <ul className="payment_list">
            {basket.map(function (item, index) {
              return (
                <li key={item.id + '-' + index}>
                  {item.title} – {item.price}
                </li>
              )
            })}
          </ul>
          <Link to="/checkout" className="payment_backLink">
            ← Back to basket
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Payment
