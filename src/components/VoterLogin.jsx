import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

function VoterLogin({ onLogin }) {
  const [voterList, setVoterList] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedVoters = JSON.parse(localStorage.getItem('voters')) || [];
    setVoterList(storedVoters);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const matchedVoter = voterList.find(v => v.username === username && v.password === password);
    if (!matchedVoter) {
      alert('Invalid credentials');
      return;
    }

    const votedUsers = JSON.parse(localStorage.getItem('votedUsers')) || [];
    const alreadyVoted = votedUsers.find(v => v.username === matchedVoter.username);

    if (alreadyVoted) {
      alert('You have already voted!');
      return;
    }

    if (onLogin) onLogin({ username: matchedVoter.username, voterId: matchedVoter.id });

    navigate('/nominee-preview'); // ✅ Redirect to nominee preview first
  };

  return (
    <div className="login-container">
      <h2>Voter Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default VoterLogin;
