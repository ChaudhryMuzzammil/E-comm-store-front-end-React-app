import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { appendErrors } from 'react-hook-form';
import AppURL from '../../api/AppURL';

const stripePromise = loadStripe('pk_test_51MqItYJqWDi2aQDh29AcZKcHvM9t4CuJa3bEXhgS4xNoIg0wM9l6sqZrzk7CiopJDFMiaDICXPdzqZqbXNmWghEZ00cbtYWIlR'); // 🔑 Public Key

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Call backend to create PaymentIntent
    const res = await fetch(AppURL.BaseURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 1000, currency: 'usd' }), // $10
    });

    const { clientSecret } = await res.json();

    const cardElement = elements.getElement(CardElement);

    const paymentResult = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
      },
    });

    if (paymentResult.error) {
      setMessage(paymentResult.error.message);
    } else if (paymentResult.paymentIntent.status === 'succeeded') {
      setMessage('Payment Successful! 🎉');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button disabled={!stripe || loading} type="submit">
        {loading ? 'Processing...' : 'Pay $10'}
      </button>
      <p>{message}</p>
    </form>
  );
}

export default function PaymentForm() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}