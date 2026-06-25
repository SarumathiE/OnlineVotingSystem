import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

function VoterVotingPage({ voterInfo }) {
  const [selectedNominee, setSelectedNominee] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [voteTime, setVoteTime] = useState(null);
  const [nomineeList, setNomineeList] = useState([]);
  const navigate = useNavigate();

  // Load nominees from localStorage
  useEffect(() => {
    const storedNominees = JSON.parse(localStorage.getItem("nominees")) || [];
    setNomineeList(storedNominees);
  }, []);

  // Check if voter already voted
  useEffect(() => {
    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];
    const existingVote = votedUsers.find(
      (v) => v.username === voterInfo.username
    );
    if (existingVote) {
      setHasVoted(true);
      setVoteTime(existingVote.timestamp);
      setSelectedNominee({ name: existingVote.nominee });
    }
  }, [voterInfo]);

  // Handle vote submission
  const handleVote = () => {
    if (!selectedNominee) {
      alert("⚠️ Please select a nominee before voting.");
      return;
    }

    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];
    const existingVote = votedUsers.find(
      (v) => v.username === voterInfo.username
    );
    if (existingVote) {
      alert("⚠️ You have already voted!");
      return;
    }

    const now = new Date().toLocaleString();

    votedUsers.push({
      username: voterInfo.username,
      id: voterInfo.voterId,
      nominee: selectedNominee.name,
      timestamp: now,
    });

    localStorage.setItem("votedUsers", JSON.stringify(votedUsers));
    localStorage.removeItem("voterInfo"); // logout voter

    setHasVoted(true);
    setVoteTime(now);

    alert("✅ Vote submitted successfully!");
  };

  // Print receipt
  const handlePrint = () => {
    window.print();
  };

  // Back to admin page
  const handleBackToAdmin = () => {
    navigate("/");
  };

  return (
    <div className="voting-page">
      <h2 className="welcome-text">Welcome, {voterInfo.username}</h2>

      {!hasVoted ? (
        <div className="nominee-list">
          <h3 className="select-text">🗳️ Select a Nominee</h3>
          {nomineeList.length === 0 ? (
            <p>No nominees available yet.</p>
          ) : (
            nomineeList.map((nominee, index) => (
              <div
                key={index}
                className={`nominee-card ${
                  selectedNominee?.name === nominee.name ? "selected" : ""
                }`}
                onClick={() => setSelectedNominee(nominee)}
              >
                <img
                  src={nominee.photoURL}
                  alt={nominee.name}
                  className="nominee-photo"
                />
                <h4 className="nominee-name">{nominee.name}</h4>
                <p className="nominee-pitch">{nominee.pitch}</p>
              </div>
            ))
          )}
          <button onClick={handleVote} className="vote-btn">
            ✅ Submit Vote
          </button>
        </div>
      ) : (
        <div className="receipt">
          <h3>✅ Vote Submitted!</h3>
          <div className="receipt-card">
            <p>
              <strong>Voter ID:</strong> {voterInfo.voterId}
            </p>
            <p>
              <strong>Username:</strong> {voterInfo.username}
            </p>
            <p>
              <strong>Time:</strong> {voteTime}
            </p>
          </div>
          <button className="print-btn" onClick={handlePrint}>
            🖨️ Print Receipt
          </button>
          <button className="back-btn" onClick={handleBackToAdmin}>
            🔙 Back to Admin Login
          </button>
        </div>
      )}
    </div>
  );
}

export default VoterVotingPage;

