import React from "react";
import { useLocation } from "react-router-dom";

function QrResults() {
  const { search } = useLocation();
  const query = new URLSearchParams(search);

  const winner = query.get("winner");
  const totalVotes = query.get("totalVotes");

  const nomineeVotes = [];
  query.forEach((value, key) => {
    if (key !== "winner" && key !== "totalVotes") {
      nomineeVotes.push({ name: key, votes: value });
    }
  });

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>📊 Voting Results</h2>
      <h3>🏆 Winner: {winner}</h3>
      <p>🗳️ Total Votes: {totalVotes}</p>

      <table style={{ margin: "20px auto", borderCollapse: "collapse", width: "60%" }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Nominee</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Votes</th>
          </tr>
        </thead>
        <tbody>
          {nomineeVotes.map((n, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>{n.name}</td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>{n.votes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default QrResults;
