import React, { useState } from 'react';
import API from '../utils/api';

const SpinGame = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [result, setResult] = useState(null);
  const [spinning, setSpinning] = useState(false);

  const handleSpin = async () => {
    setSpinning(true);
    try {
      const res = await API.post('/game/spin', { userId: user._id });

      alert(res.data.message);

      const updatedUser = { ...user, wallet: res.data.newBalance };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));

      setResult(res.data.reward);
    } catch (err) {
      alert(err.response.data.message || 'Spin failed');
    } finally {
      setSpinning(false);
    }
  };

  return (
    <div className="text-center mt-4">
      <h4>🎰 Spin & Win</h4>
      <p>₹10 per spin — try your luck!</p>
      <button className="btn btn-danger" onClick={handleSpin} disabled={spinning}>
        {spinning ? 'Spinning...' : 'Spin Now 🎯'}
      </button>
      {result !== null && (
        <div className="mt-3">
          <h5>You won: ₹{result}</h5>
        </div>
      )}
    </div>
  );
};

export default SpinGame;
