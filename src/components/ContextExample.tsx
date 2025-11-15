import { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import '../styles/Context.css';

function UserGreeting() {
  const authContext = useContext(AuthContext);

  return (
    <div className="greeting-box">
      <h3>User Greeting</h3>
      <p className="greeting-text">Welcome, {authContext}!</p>
    </div>
  );
}

function UserProfile() {
  const authContext = useContext(AuthContext);

  return (
    <div className="profile-box">
      <h3>User Profile</h3>
      <p>Username: <strong>{authContext}</strong></p>
    </div>
  );
}

function ContextExample() {
  const [userName, setUserName] = useState<string>('Adilzhan');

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
