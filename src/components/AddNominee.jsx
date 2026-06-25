import React, { useState } from 'react';
import '../index.css';

function AddNominee() {
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeId, setNomineeId] = useState('');
  const [pitch, setPitch] = useState('');
  const [photo, setPhoto] = useState(null);

  const handleAddNominee = (e) => {
    e.preventDefault();

    if (!nomineeName || !nomineeId || !pitch || !photo) {
      alert('Please fill out all fields.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const newNominee = {
        id: nomineeId,
        name: nomineeName,
        pitch,
        photoURL: reader.result,
      };

      const existing = JSON.parse(localStorage.getItem('nominees')) || [];
      const updated = [...existing, newNominee];
      localStorage.setItem('nominees', JSON.stringify(updated));

      // Reset form
      setNomineeName('');
      setNomineeId('');
      setPitch('');
      setPhoto(null);
      alert('Nominee added successfully!');
    };

    reader.readAsDataURL(photo);
  };

  return (
    <div className="form-container">
      <h2>Add Nominee</h2>
      <form onSubmit={handleAddNominee} className="form">
        <label htmlFor="nomineeId">Nominee ID</label>
        <input
          type="text"
          id="nomineeId"
          value={nomineeId}
          onChange={(e) => setNomineeId(e.target.value)}
          placeholder="Enter nominee ID"
        />

        <label htmlFor="nomineeName">Nominee Name</label>
        <input
          type="text"
          id="nomineeName"
          value={nomineeName}
          onChange={(e) => setNomineeName(e.target.value)}
          placeholder="Enter nominee name"
        />

        <label htmlFor="pitch">One-Line Pitch</label>
        <input
          type="text"
          id="pitch"
          value={pitch}
          onChange={(e) => setPitch(e.target.value)}
          placeholder="Why should people vote for this nominee?"
        />

        <label htmlFor="photo">Upload Photo</label>
        <input
          type="file"
          id="photo"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files[0])}
        />

        <button type="submit" className="submit-button">Add Nominee</button>
      </form>
    </div>
  );
}

export default AddNominee;
