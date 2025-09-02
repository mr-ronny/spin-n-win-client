// client/src/pages/AdminWithdraws.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminWithdraws = () => {
  const [withdraws, setWithdraws] = useState([]);

  const fetchWithdraws = async () => {
    const res = await axios.get('http://localhost:5000/api/withdraw/all');
    setWithdraws(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.patch(`http://localhost:5000/api/withdraw/${id}`, { status });
    fetchWithdraws();
  };

  useEffect(() => {
    fetchWithdraws();
  }, []);

  return (
    <div className="container mt-5">
      <h2>📋 All Withdraw Requests</h2>
      <table className="table mt-3">
        <thead>
          <tr>
            <th>User Email</th>
            <th>Amount</th>
            <th>UPI</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {withdraws.map((w) => (
            <tr key={w._id}>
              <td>{w.userId.email}</td>
              <td>₹{w.amount}</td>
              <td>{w.upiId}</td>
              <td>{w.status}</td>
              <td>
                {w.status === 'pending' && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => updateStatus(w._id, 'approved')}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateStatus(w._id, 'rejected')}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminWithdraws;
