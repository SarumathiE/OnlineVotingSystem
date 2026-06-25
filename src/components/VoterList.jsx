import React, { useState, useEffect } from 'react';
import '../index.css';

function VoterList() {
  const [voters, setVoters] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editedVoter, setEditedVoter] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('voters');
    if (saved) {
      setVoters(JSON.parse(saved));
    }
  }, []);

  const handleDelete = (index) => {
    const updated = [...voters];
    updated.splice(index, 1);
    setVoters(updated);
    localStorage.setItem('voters', JSON.stringify(updated));
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditedVoter({ ...voters[index] });
  };

  const handleSave = () => {
    const updated = [...voters];
    updated[editIndex] = editedVoter;
    setVoters(updated);
    localStorage.setItem('voters', JSON.stringify(updated));
    setEditIndex(null);
  };

  const handleChange = (e) => {
    setEditedVoter({ ...editedVoter, [e.target.name]: e.target.value });
  };

  return (
    <div className="dashboard-container voter-list-page">
      <h2 className="title">Voter List</h2>
      {voters.length === 0 ? (
        <p className="empty-text">No voters added yet.</p>
      ) : (
        <div className="voter-list-container">
          <table className="voter-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Voter ID</th>
                <th>Username</th>
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {voters.map((voter, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  {editIndex === index ? (
                    <>
                      <td>
                        <input
                          name="name"
                          value={editedVoter.name}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          name="voterId"
                          value={editedVoter.voterId}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          name="username"
                          value={editedVoter.username}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          name="password"
                          value={editedVoter.password}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <button className="btn save" onClick={handleSave}>
                          Save
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{voter.name}</td>
                      <td>{voter.id}</td>
                      <td>{voter.username}</td>
                      <td>{voter.password}</td>
                      <td>
                        <button
                          className="btn edit"
                          onClick={() => handleEdit(index)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn delete"
                          onClick={() => handleDelete(index)}
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default VoterList;
