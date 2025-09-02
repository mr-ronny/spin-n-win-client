import React from 'react';
import Wallet from '../components/Wallet';
import SpinGame from '../components/SpinGame';
import WithdrawForm from '../components/Withdraw';
import { Link } from 'react-router-dom';




const Dashboard = () => {
  return (
    <div className="container mt-5">
      <h2>Welcome to Spin & Win Dashboard 🎯</h2>
      <Link to="/admin/withdraws" className="btn btn-dark mt-3">Admin Panel</Link>
      <Link to="/withdraw" className="btn btn-warning mt-3">Withdraw</Link>

      <Wallet />
      <SpinGame />
    </div>
  );
};

export default Dashboard;
