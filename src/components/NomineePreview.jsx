import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

function NomineePreview() {
  const [nominees, setNominees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedNominees = JSON.parse(localStorage.getItem("nomineePreviewList")) || [];
    setNominees(storedNominees);
  }, []);

  // ✅ Delete function
  const handleDelete = (id) => {
    const updatedNominees = nominees.filter((nominee) => nominee.id !== id);
    setNominees(updatedNominees);
    localStorage.setItem("nomineePreviewList", JSON.stringify(updatedNominees));
  };

  return (
    <div className="nominee-preview">
      <h2>Nominee Preview</h2>
      {nominees.length === 0 ? (
        <p>No nominees to preview.</p>
      ) : (
        <>
          <div className="nominee-preview-list">
            {nominees.map((nominee) => (
              <div className="nominee-card" key={nominee.id}>
                <img src={nominee.photoURL} alt={nominee.name} className="nominee-photo" />
                <h3>{nominee.name}</h3>
                <p><strong>ID:</strong> {nominee.id}</p>
                <p><strong>Pitch:</strong> {nominee.pitch}</p>
                <p><strong>Moto:</strong> {nominee.moto}</p>
                <p><strong>Age:</strong> {nominee.age}</p>
                <p><strong>Education:</strong> {nominee.education}</p>

                
                
              </div>
            ))}
          </div>

          {/* ✅ Next Vote Button */}
          <div className="next-btn-container">
            <button className="next-btn" onClick={() => navigate("/voter/vote")}>
              Next: Vote
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default NomineePreview;
