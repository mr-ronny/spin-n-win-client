import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import Withdraw from './pages/Withdraw';
import AdminWithdraws from './pages/AdminWithdraws';

{/* <Route path="/admin/withdraws" element={<AdminWithdraws />} /> */}


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/admin/withdraws" element={<AdminWithdraws />} />

      </Routes>
    </>
  );
};

export default App;
