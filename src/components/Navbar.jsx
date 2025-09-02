import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/dashboard">Spin & Win</Link>
      <div>
        {user ? (
          <>
            <span className="text-white me-3">{user.email}</span>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/signup" className="btn btn-outline-light btn-sm">Signup</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
