import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";

import Auth from "./Auth";
import "./App.css";

function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const checkNews = async () => {
    if (!text.trim()) {
      setError("Please fill the news text first");
      setResult("");
      return;
    }

    setError("");

    try {
      const response = await axios.post("http://localhost:5000/predict", {
        text,
      });
      setResult(response.data.prediction);
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="home-hero">
      <div className="home-content">
        <div className="home-left">
          <p className="welcome">WELCOME TO FAKE NEWS DETECTOR</p>
          <h1>
            Hi, I’m <span>AI Detector</span>
            <br />
            Your News Analyzer.
          </h1>
          <p className="description">
            This system uses Machine Learning and NLP techniques to detect
            whether a news article is real or fake in real-time.
          </p>

          <textarea
            placeholder="Enter news text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={checkNews}>Check News</button>

          {error && <div className="error">{error}</div>}
          {result && <div className="result">{result}</div>}
        </div>

        <div className="home-right">
          <img
            src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1"
            alt="Developer"
          />
        </div>
      </div>
    </div>
  );
}



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
