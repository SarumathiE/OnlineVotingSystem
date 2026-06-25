// LiveVoteCount.jsx
import React, { useState, useEffect } from "react";

function LiveVoteCount() {
  const [votes, setVotes] = useState([]);

  // Simulated fetching votes (replace with backend API later)
  const fetchVotes = () => {
    // Example data (you can replace with real API call)
    const sampleData = [
      { nominee: "Nominee A", count: Math.floor(Math.random() * 50) },
      { nominee: "Nominee B", count: Math.floor(Math.random() * 50) },
      { nominee: "Nominee C", count: Math.floor(Math.random() * 50) },
    ];
    setVotes(sampleData);
  };

  useEffect(() => {
    fetchVotes();
    const interval = setInterval(fetchVotes, 3000); // update every 3 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="voter-list-container">
      <h2>📊 Live Vote Counting</h2>
      <table className="voter-table">
        <thead>
          <tr>
            <th>Nominee</th>
            <th>Vote Count</th>
          </tr>
        </thead>
        <tbody>
          {votes.map((vote, index) => (
            <tr key={index}>
              <td>{vote.nominee}</td>
              <td>{vote.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LiveVoteCount;
