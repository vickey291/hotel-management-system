
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>

        <h2>Welcome to Paradise Nursery</h2>

        <p>
          Discover the beauty of nature with our
          beautiful collection of indoor and outdoor
          plants. Bring freshness and greenery
          into your home.
        </p>

        <button
          className="get-started-btn"
          onClick={() => window.location.href = "/products"}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
