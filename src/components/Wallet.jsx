import React, { useState, useEffect } from 'react';
import API from '../utils/api';

const Wallet = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [amount, setAmount] = useState(null);

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleAddMoney = async (amt) => {
    setAmount(amt);
    const res = await loadRazorpay();
    if (!res) return alert('Razorpay SDK failed');

    // Create Order
    const order = await API.post('/payment/create-order', { amount: amt });

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: amt * 100,
      currency: 'INR',
      name: 'Spin & Win',
      description: 'Add Money to Wallet',
      order_id: order.data.orderId,
      handler: async function (response) {
        const verifyRes = await API.post('/payment/verify-payment', {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          amount: amt,
          userId: user._id,
        });

        if (verifyRes.data.success) {
          alert('Wallet updated!');
          const updatedUser = { ...user, wallet: user.wallet + amt };
          setUser(updatedUser);
          localStorage.setItem('user', JSON.stringify(updatedUser));
        } else {
          alert('Payment verification failed');
        }
      },
      prefill: {
        email: user.email,
      },
      theme: {
        color: '#0d6efd',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="text-center mt-4">
      <h4>Your Wallet: ₹{user.wallet}</h4>
      <button className="btn btn-outline-primary m-2" onClick={() => handleAddMoney(10)}>Add ₹10</button>
      <button className="btn btn-outline-success m-2" onClick={() => handleAddMoney(50)}>Add ₹50</button>
      <button className="btn btn-outline-warning m-2" onClick={() => handleAddMoney(100)}>Add ₹100</button>
    </div>
  );
};

export default Wallet;
