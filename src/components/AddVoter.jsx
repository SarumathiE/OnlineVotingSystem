import React, { useState } from 'react';
import '../index.css';

function AddVoter() {
  const [name, setName] = useState('');
  const [voterId, setVoterId] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleAddVoter = (e) => {
    e.preventDefault();

    if (!name || !voterId || !username || !password) {
      alert('Please fill all the fields');
      return;
    }

    // Get previous voters (if any)
    const savedVoters = JSON.parse(localStorage.getItem('voters')) || [];

    // Check for duplicates
    const duplicate = savedVoters.find(
      (v) => v.id === voterId || v.username === username
    );
    if (duplicate) {
      alert('Duplicate Voter ID or Username!');
      return;
    }

    const newVoter = {
     id: voterId,
      name,
      username,
      password,
    };

    const updatedVoters = [...savedVoters, newVoter];
    localStorage.setItem('voters', JSON.stringify(updatedVoters));

    // Reset form
    setName('');
    setVoterId('');
    setUsername('');
    setPassword('');
    alert('✅ Voter added successfully!');
  };

  return (
    <div className="dashboard-container-addvoter " >
      <h2>Add Voter</h2>

      <form onSubmit={handleAddVoter} className="login-form">
        <input
          type="text"
          placeholder="Voter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Voter ID"
          value={voterId}
          onChange={(e) => setVoterId(e.target.value)}
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Add Voter</button>
      </form>
    </div>
  );
}

export default AddVoter;
