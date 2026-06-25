import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-grid">
        {/* Add Voter */}
        <div className="dashboard-card">
          <h3>Add Voter</h3>
          <p>Register a new voter for the election.</p>
          <button onClick={() => navigate('/add-voter')}>Add Voter</button>
        </div>

        {/* Voter List */}
        <div className="dashboard-card">
          <h3>Voter List</h3>
          <p>View and manage the list of voters.</p>
          <button onClick={() => navigate('/voter-list')}>View Voters</button>
        </div>

        {/* Add Nominee */}
        <div className="dashboard-card">
          <h3>Add Nominee</h3>
          <p>Add nominee with photo and one-line pitch.</p>
          <button onClick={() => navigate('/add-nominee')}>Add Nominee</button>
        </div>

        {/* Nominee List */}
        <div className="dashboard-card">
          <h3>Nominee List</h3>
          <p>View or remove nominees.</p>
          <button onClick={() => navigate('/nominee-list')}>View Nominees</button>
        </div>

        {/* Add Nominee Preview (Admin) */}
<div className="dashboard-card">
  <h3>Add Nominee Preview</h3>
  <p>Admin can add nominee details including photo, pitch, age, education, moto.</p>
  <button onClick={() => navigate('/add-nominee-preview')}>Add Nominee Details</button>
</div>


        {/* View Results */}
        <div className="dashboard-card">
          <h3>View Results</h3>
          <p>See real-time voting results.</p>
          <button onClick={() => navigate('/view-results')}>View Results</button>
        </div>
      </div>

      <button onClick={onLogout} className="logout-button">Logout</button>
    </div>
  );
}

export default AdminDashboard;
