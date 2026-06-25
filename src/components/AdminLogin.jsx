import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../index.css'; 

function AdminLogin({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
  e.preventDefault();

  if (username === 'admin' && password === 'admin123') {
    localStorage.setItem("adminLoggedIn", "true"); // persist login
    onLoginSuccess(true); 
  } else {
    alert('Invalid credentials. Try admin / admin123');
  }
};

  return (
    <div className="login-container">
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
          required
        />
        <button type="submit">Login</button>
      </form>

      {/* Voter login link */}
      <p style={{ marginTop: '20px' }}>
        Are you a voter?{' '}
        <Link to="/voter-login">
          <button>Go to Voter Login</button>
        </Link>
      </p>
    </div>
  );
}

export default AdminLogin;
