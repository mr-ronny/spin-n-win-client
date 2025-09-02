import React, { useState } from 'react';
import API from '../utils/api';

const WithdrawForm = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [amount, setAmount] = useState('');
  const [upiId, setUpiId] = useState('');

  const handleWithdraw = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/withdraw/request', {
        userId: user._id,
        amount,
        upiId,
      });
      alert(res.data.message);
      setAmount('');
      setUpiId('');
    } catch (err) {
      alert(err.response?.data?.message || 'Withdraw error');
    }
  };

  return (
    <div className="mt-4">
      <h5>💸 Withdraw Money</h5>
      <form onSubmit={handleWithdraw}>
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="form-control mb-2"
          required
        />
        <input
          type="text"
          placeholder="UPI ID"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          className="form-control mb-2"
          required
        />
        <button className="btn btn-warning">Request Withdraw</button>
      </form>
    </div>
  );
};

export default WithdrawForm;
