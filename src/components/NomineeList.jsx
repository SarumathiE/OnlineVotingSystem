import React, { useState, useEffect } from 'react';
import '../index.css';

function NomineeList() {
  const [nominees, setNominees] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('nominees')) || [];
    setNominees(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = nominees.filter((n) => n.id !== id);
    setNominees(updated);
    localStorage.setItem('nominees', JSON.stringify(updated));
  };

  return (
    <div className="nominee-preview-container">
      <h2>Nominee List</h2>
      <div className="nominee-preview-list">
        {nominees.length === 0 && <p>No nominees added yet.</p>}
        {nominees.map((nominee) => (
          <div className="nominee-card" key={nominee.id}>
            <img src={nominee.photoURL} alt={nominee.name} className="nominee-photo" />
            <h3>{nominee.name}</h3>
            <p>ID: {nominee.id}</p>
            <p>Pitch: {nominee.pitch}</p>
            <button onClick={() => handleDelete(nominee.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NomineeList;
