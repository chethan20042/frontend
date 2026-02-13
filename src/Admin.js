import React, { useState, useEffect } from "react";
import "./Admin.css";

function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [results, setResults] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (auth === "true") {
      setLoggedIn(true);
      fetchAllData();
    }
  }, []);

  const fetchAllData = () => {
    // Model stats
    fetch("http://localhost:5000/admin/stats")
      .then((res) => res.json())
      .then((data) => setStats(data));

    // Users
    fetch("http://localhost:5000/admin/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));

    // Results
    fetch("http://localhost:5000/admin/results")
      .then((res) => res.json())
      .then((data) => setResults(data));
  };

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      localStorage.setItem("adminAuth", "true");
      setLoggedIn(true);
      fetchAllData();
    } else {
      alert("Invalid username or password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    setLoggedIn(false);
  };

  // LOGIN SCREEN
  if (!loggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2>Admin Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD
  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>Admin</h2>
        <ul>
          <li>Dashboard</li>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </div>

      <div className="admin-content">
        <div className="admin-header">Dashboard</div>

        <div className="card-container">
          <div className="card">
            <p>Model</p>
            <h3>{stats.model}</h3>
          </div>

          <div className="card">
            <p>Status</p>
            <h3>{stats.status}</h3>
          </div>
        </div>

        {/* USERS TABLE */}
        <h3>Registered Users</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, index) => (
              <tr key={index}>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* RESULTS TABLE */}
        <h3>Checked News</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>News Text</th>
              <th>Result</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, index) => (
              <tr key={index}>
                <td>{r.text}</td>
                <td>{r.result}</td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;
