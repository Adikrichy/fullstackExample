import React, { useState } from 'react';
import AuthContext from '../context/AuthContext';
import '../styles/Context.css';

// Child component that consumes context
function UserGreeting() {
  const authContext = React.useContext(AuthContext);

  return (
    <div className="greeting-box">
      <h3>User Greeting</h3>
      <p className="greeting-text">Welcome, {authContext}!</p>
    </div>
  );
}

// Another nested child component
function UserProfile() {
  const authContext = React.useContext(AuthContext);

  return (
    <div className="profile-box">
      <h3>User Profile</h3>
      <p>Username: <strong>{authContext}</strong></p>
    </div>
  );
}

function ContextExample() {
  const [userName, setUserName] = useState('Adilzhan');

  return (
    <div className="context-container">
      <h2>Context API Example</h2>
      
      <div className="input-section">
        <label htmlFor="username">Change Username:</label>
        <input
          type="text"
          id="username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter username"
        />
      </div>

      {/* Provide context to child components */}
      <AuthContext.Provider value={userName}>
        <div className="context-consumers">
          <UserGreeting />
          <UserProfile />
        </div>
      </AuthContext.Provider>
    </div>
  );
}

export default ContextExample;

