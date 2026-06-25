import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { QRCodeCanvas } from "qrcode.react";
import "../index.css";

function ViewResults() {
  const [voteCounts, setVoteCounts] = useState({});
  const [votedUsers, setVotedUsers] = useState([]);
  const [winner, setWinner] = useState("");

  useEffect(() => {
    const votes = JSON.parse(localStorage.getItem("votedUsers")) || [];
    setVotedUsers(votes);

    const counts = {};
    votes.forEach(vote => {
      counts[vote.nominee] = (counts[vote.nominee] || 0) + 1;
    });
    setVoteCounts(counts);

    // Compute winner dynamically
    let maxVotes = -1;
    let topNominee = "";
    Object.entries(counts).forEach(([nominee, count]) => {
      if (count > maxVotes) {
        maxVotes = count;
        topNominee = nominee;
      }
    });
    setWinner(topNominee);
  }, []);

  const handlePrint = () => window.print();
  const handleClear = () => {
    localStorage.removeItem("votedUsers");
    setVoteCounts({});
    setVotedUsers([]);
    setWinner("");
    alert("✅ All voting results cleared.");
  };

  const chartData = Object.entries(voteCounts).map(([nominee, count]) => ({
    name: nominee,
    value: count
  }));
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#B10DC9", "#FF4136"];

  // ✅ QR shows only winner name as plain text
  const qrText = winner || "No winner yet";

  return (
    <div className="results-container">
      <h2>📊 Voting Results</h2>

      {Object.keys(voteCounts).length === 0 ? (
        <p>No votes submitted yet.</p>
      ) : (
        <>
          <table className="results-table">
            <thead>
              <tr>
                <th>Nominee</th>
                <th>Total Votes</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(voteCounts).map(([nominee, count], idx) => (
                <tr key={idx}>
                  <td>{nominee}</td>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="chart-container">
            <h3>📈 Vote Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(1)}%)`}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ marginTop: "30px", textAlign: "center" }}>
            <h3>📱 Scan QR to See Winner</h3>
            <QRCodeCanvas
              id="results-qr"
              value={qrText}
              size={220}
              level="H"
              includeMargin={true}
              renderAs="canvas"
            />
            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => {
                  const canvas = document.getElementById("results-qr");
                  const dataUrl = canvas.toDataURL("image/png");
                  const link = document.createElement("a");
                  link.href = dataUrl;
                  link.download = "winner-qr.png";
                  link.click();
                }}
              >
                📤 Download QR
              </button>
            </div>
          </div>
        </>
      )}

      <h3>🧾 Voted Users</h3>
      {votedUsers.length === 0 ? (
        <p>No votes yet.</p>
      ) : (
        <table className="results-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Voter ID</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {votedUsers.map((vote, idx) => (
              <tr key={idx}>
                <td>{vote.username}</td>
                <td>{vote.id}</td>
                <td>{vote.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="btn-wrapper">
        <button className="print-btn" onClick={handlePrint}>🖨️ Print</button>
        <button className="clear-btn" onClick={handleClear}>🗑️ Clear</button>
      </div>
    </div>
  );
}

export default ViewResults;
