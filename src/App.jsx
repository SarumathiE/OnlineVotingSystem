import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import AddVoter from "./components/AddVoter";
import VoterList from "./components/VoterList";
import AddNominee from "./components/AddNominee";
import NomineeList from "./components/NomineeList";
import AddNomineePreview from "./components/AddNomineePreview";
import NomineePreview from "./components/NomineePreview";
import ViewResults from "./components/ViewResults";
import LiveVoteCount from "./components/LiveVoteCount";
import VoterLogin from "./components/VoterLogin";
import VoterVotingPage from "./components/VoterVotingPage";
import VoterDashboard from "./components/VoterDashboard";
import QRResults from "./components/QrResults"
import "./App.css";

function App() {
  // --- Admin Login State ---
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    localStorage.getItem("adminLoggedIn") === "true"
  );

  // --- Voter Login State ---
  const [isVoterLoggedIn, setIsVoterLoggedIn] = useState(false);
  const [loggedInVoterInfo, setLoggedInVoterInfo] = useState(null);

  // --- Dark Mode State ---
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  // --- Persist Voter Login on Refresh ---
  useEffect(() => {
    const voterInfo = JSON.parse(localStorage.getItem("voterInfo"));
    if (voterInfo) {
      setIsVoterLoggedIn(true);
      setLoggedInVoterInfo(voterInfo);
    }
  }, []);

  // --- Apply Dark/Light Class Globally ---
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // --- Toggle Dark/Light ---
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // --- Handle Voter Login ---
  const handleVoterLogin = (voterData) => {
    setIsVoterLoggedIn(true);
    setLoggedInVoterInfo(voterData);
    localStorage.setItem("voterInfo", JSON.stringify(voterData));
  };

  // --- Handle Voter Logout ---
  const handleVoterLogout = () => {
    setIsVoterLoggedIn(false);
    setLoggedInVoterInfo(null);
    localStorage.removeItem("voterInfo");
  };

  // --- Handle Admin Logout ---
  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("adminLoggedIn");
  };

  return (
    <Router>
      <div className="app-container">
        <button onClick={toggleDarkMode} className="mode-toggle">
          {darkMode ? "☀️" : "🌙"}
        </button>

        <main className="app-dashboard">
          <Routes>
            {/* Admin Routes */}
            <Route
              path="/"
              element={
                isAdminLoggedIn ? (
                  <Navigate to="/admin/dashboard" />
                ) : (
                  <AdminLogin
                    onLoginSuccess={() => {
                      setIsAdminLoggedIn(true);
                      localStorage.setItem("adminLoggedIn", "true");
                    }}
                  />
                )
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                isAdminLoggedIn ? (
                  <AdminDashboard onLogout={handleAdminLogout} />
                ) : (
                  <Navigate to="/" />
                )
              }
            />
            <Route
              path="/add-voter"
              element={isAdminLoggedIn ? <AddVoter /> : <Navigate to="/" />}
            />
            <Route
              path="/voter-list"
              element={isAdminLoggedIn ? <VoterList /> : <Navigate to="/" />}
            />
            {/* Admin Routes */}
<Route
  path="/add-nominee"
  element={isAdminLoggedIn ? <AddNominee /> : <Navigate to="/" />}
/>
<Route
  path="/nominee-list"
  element={isAdminLoggedIn ? <NomineeList /> : <Navigate to="/" />}
/>
<Route
  path="/add-nominee-preview"
  element={isAdminLoggedIn ? <AddNomineePreview isAdmin={true} /> : <Navigate to="/" />}
/>

{/* Voter Routes */}
<Route
  path="/nominee-preview"
  element={isVoterLoggedIn ? <NomineePreview /> : <Navigate to="/voter-login" />}
/>

            <Route
              path="/view-results"
              element={isAdminLoggedIn ? <ViewResults /> : <Navigate to="/" />}
            />
            <Route
              path="/live-vote-count"
              element={isAdminLoggedIn ? <LiveVoteCount /> : <Navigate to="/" />}
            />

            {/* Voter Routes */}
            <Route
              path="/voter-login"
              element={<VoterLogin onLogin={handleVoterLogin} />}
            />
            
            <Route
              path="/voter/vote"
              element={
                isVoterLoggedIn && loggedInVoterInfo ? (
                  <VoterVotingPage voterInfo={loggedInVoterInfo} />
                ) : (
                  <Navigate to="/voter-login" />
                )
              }
            />

            <Route path="/qr-results" element={<QRResults />} />

            <Route
              path="/voter/dashboard"
              element={
                isVoterLoggedIn ? (
                  <VoterDashboard onLogout={handleVoterLogout} />
                ) : (
                  <Navigate to="/voter-login" />
                )
              }
            />

            {/* Catch All */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
