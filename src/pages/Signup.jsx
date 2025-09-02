// import React, { useState } from 'react';
// import API from '../utils/api';
// import { useNavigate } from 'react-router-dom';

// const Signup = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();
//   const [message, setMessage] = useState('');

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post('/auth/signup', form);
//       setMessage(res.data.message);
//       navigate('/');
//     } catch (err) {
//       setMessage(err.response?.data?.message || 'Signup failed');
//     }
//   };

//   return (
//     <div className="container mt-5" style={{ maxWidth: '400px' }}>
//       <h2>Signup</h2>
//       <form onSubmit={handleSubmit}>
//         <input type="email" name="email" placeholder="Email" className="form-control mb-2" onChange={handleChange} required />
//         <input type="password" name="password" placeholder="Password" className="form-control mb-2" onChange={handleChange} required />
//         <button className="btn btn-primary w-100">Create Account</button>
//       </form>
//       {message && <p className="mt-2 text-center text-info">{message}</p>}
//     </div>
//   );
// };

// export default Signup;



import React, { useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/signup', form);
      alert('Signup successful');
      navigate('/');
    } catch (err) {
      alert(err.response.data.message || 'Signup error');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" type="email" placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="form-control mb-2" type="password" placeholder="Password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="btn btn-success">Signup</button>
      </form>
    </div>
  );
};

export default Signup;

