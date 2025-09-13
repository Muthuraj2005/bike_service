import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';

const Login = () => {
  const [role, setRole] = useState('user');
  const [showDropdown, setShowDropdown] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === 'user') {
      const storedUser = JSON.parse(localStorage.getItem('registeredUser'));

      if (storedUser?.email === email && storedUser?.password === password) {
        alert('User Login Successful!');
        navigate('/home'); // ✅ User goes to home
      } else {
        alert('Invalid email or password for user.');
      }
    } 
    
    else if (role === 'admin') {
      // ✅ Check admin credentials
      if (email === 'admin@gmail.com' && password === 'admin123') {
        alert('Admin Login Successful!');
        navigate('/admindashboard'); // ✅ Goes to Admin Page
      } else {
        alert('Invalid admin credentials');
      }
    } 
  
    else if (role === 'staff') {
      const storedStaff = JSON.parse(localStorage.getItem('staff')) || [];
      const staffFound = storedStaff.find(s => s.email === email && s.password === password);

      if (staffFound) {
        alert('Staff Login Successful!');
        navigate('/staff-dashboard'); // ✅ Staff page (you can create later)
      } else {
        alert('Invalid staff credentials');
      }
    }
  };

  return (
    <div className="login-container">
      <h2>Bike Service App Login</h2>

      {/* ▼ Dropdown for Role Selection */}
      <div className="role-dropdown">
        <div className="selected-role" onClick={() => setShowDropdown(!showDropdown)}>
          {role.charAt(0).toUpperCase() + role.slice(1)} <span className="chevron">&#9660;</span>
        </div>
        {showDropdown && (
          <div className="dropdown-menu">
            <div onClick={() => { setRole('user'); setShowDropdown(false); }}>User</div>
            <div onClick={() => { setRole('admin'); setShowDropdown(false); }}>Admin</div>
            <div onClick={() => { setRole('staff'); setShowDropdown(false); }}>Staff</div>
          </div>
        )}
      </div>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>

      {role === 'user' && (
        <div className="register-link">
          <p>Don't have an account? <span onClick={() => navigate('/register')}>Register here</span></p>
        </div>
      )}
    </div>
  );
};

export default Login;
