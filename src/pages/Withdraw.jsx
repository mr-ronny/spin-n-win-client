// client/src/pages/Withdraw.jsx
import React, { useState } from 'react';
import axios from 'axios';

const Withdraw = () => {
  const [amount, setAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [message, setMessage] = useState('');


  const user = JSON.parse(localStorage.getItem('user'));
  const userId = user?._id;

//   const userId = localStorage.getItem('userId');

  const handleWithdraw = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/withdraw/request', {
        userId,
        amount,
        upiId,
      });
      setMessage(res.data.message);
      setAmount('');
      setUpiId('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Withdraw error');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Withdraw 💸</h2>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="form-control mb-2"
      />
      <input
        type="text"
        placeholder="Enter UPI ID"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        className="form-control mb-2"
      />
      <button className="btn btn-success" onClick={handleWithdraw}>
        Request Withdraw
      </button>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
};

export default Withdraw;
