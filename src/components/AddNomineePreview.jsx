import React, { useState, useEffect } from "react";
import "../index.css";

function NomineeManagement() {
  const [nominees, setNominees] = useState([]);
  const [nomineeName, setNomineeName] = useState("");
  const [nomineeId, setNomineeId] = useState("");
  const [pitch, setPitch] = useState("");
  const [moto, setMoto] = useState("");
  const [age, setAge] = useState("");
  const [education, setEducation] = useState("");
  const [photo, setPhoto] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("nomineePreviewList")) || [];
    setNominees(stored);
  }, []);

  const resetForm = () => {
    setNomineeName("");
    setNomineeId("");
    setPitch("");
    setMoto("");
    setAge("");
    setEducation("");
    setPhoto(null);
    setEditIndex(null);
  };

  const handleAddNominee = (e) => {
    e.preventDefault();

    if (!nomineeName || !nomineeId || !pitch || !moto || !age || !education) {
      alert("Please fill out all fields.");
      return;
    }

    // function to save nominee with given photo
    const saveNominee = (photoURL) => {
      const newNominee = {
        id: nomineeId,
        name: nomineeName,
        pitch,
        moto,
        age,
        education,
        photoURL,
        createdAt:
          editIndex !== null && nominees[editIndex].createdAt
            ? nominees[editIndex].createdAt // keep old date if editing
            : new Date().toLocaleString(),
      };

      let updated;
      if (editIndex !== null) {
        updated = [...nominees];
        updated[editIndex] = newNominee;
        alert("Nominee updated!");
      } else {
        updated = [...nominees, newNominee];
        alert("Nominee added!");
      }

      setNominees(updated);
      localStorage.setItem("nomineePreviewList", JSON.stringify(updated));
      resetForm();
    };

    if (photo) {
      const reader = new FileReader();
      reader.onloadend = () => {
        saveNominee(reader.result);
      };
      reader.readAsDataURL(photo);
    } else {
      // if editing and no new photo selected → keep old photo
      const existingPhoto =
        editIndex !== null ? nominees[editIndex].photoURL : null;
      saveNominee(existingPhoto);
    }
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this nominee?")) {
      const updated = [...nominees];
      updated.splice(index, 1);
      setNominees(updated);
      localStorage.setItem("nomineePreviewList", JSON.stringify(updated));
    }
  };

  const handleEdit = (index) => {
    const nominee = nominees[index];
    setNomineeId(nominee.id);
    setNomineeName(nominee.name);
    setPitch(nominee.pitch);
    setMoto(nominee.moto);
    setAge(nominee.age);
    setEducation(nominee.education);
    setPhoto(null); // don’t force re-upload
    setEditIndex(index);
  };

  return (
    <div className="nominee-management-container">
      {/* Add / Edit Nominee Form */}
      <div className="add-nominee-section">
        <h2>{editIndex !== null ? "Edit Nominee" : "Add Nominee for Preview"}</h2>
        <form onSubmit={handleAddNominee} className="add-nominee-form">
          <input
            type="text"
            placeholder="Nominee ID"
            value={nomineeId}
            onChange={(e) => setNomineeId(e.target.value)}
          />
          <input
            type="text"
            placeholder="Name"
            value={nomineeName}
            onChange={(e) => setNomineeName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Pitch"
            value={pitch}
            onChange={(e) => setPitch(e.target.value)}
          />
          <input
            type="text"
            placeholder="Moto"
            value={moto}
            onChange={(e) => setMoto(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            type="text"
            placeholder="Education"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
          />

          <button type="submit">
            {editIndex !== null ? "Update Nominee" : "Add Nominee"}
          </button>
          {editIndex !== null && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Nominee List Table */}
      <div className="nominee-list-section">
        <h2>Nominee List</h2>
        {nominees.length > 0 ? (
          <div className="nominee-table-container">
            <table className="nominee-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Pitch</th>
                  <th>Moto</th>
                  <th>Age</th>
                  <th>Education</th>
                  <th>Photo</th>
                  <th>Date Added</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {nominees.map((nominee, index) => (
                  <tr key={index}>
                    <td>{nominee.id}</td>
                    <td>{nominee.name}</td>
                    <td>{nominee.pitch}</td>
                    <td>{nominee.moto}</td>
                    <td>{nominee.age}</td>
                    <td>{nominee.education}</td>
                    <td>
                      {nominee.photoURL ? (
                        <img src={nominee.photoURL} alt={nominee.name} width="60" />
                      ) : (
                        "No Photo"
                      )}
                    </td>
                    <td>{nominee.createdAt}</td>
                    <td>
                      <button onClick={() => handleEdit(index)}>Edit</button>
                      <button onClick={() => handleDelete(index)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No nominees added yet.</p>
        )}
      </div>
    </div>
  );
}

export default NomineeManagement;
