import { useState } from 'react';
import '../styles/Conditional.css';

// Login Component
function Login({ onLogin }) {
  return (
    <div className="auth-box">
      <h3>Please Login</h3>
      <button onClick={onLogin} className="auth-button">
        Login
      </button>
    </div>
  );
}

// Logout Component
function Logout({ onLogout, username }) {
  return (
    <div className="auth-box">
      <h3>Welcome, {username}!</h3>
      <p>You are logged in</p>
      <button onClick={onLogout} className="auth-button logout">
        Logout
      </button>
    </div>
  );
}

function ConditionalExample() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const username = "Adilzhan";

  return (
    <div className="conditional-container">
      <h2>Conditional Rendering</h2>
      
      {/* Using ternary operator for conditional rendering */}
      {isLoggedIn ? (
        <Logout 
          onLogout={() => setIsLoggedIn(false)} 
          username={username}
        />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default ConditionalExample;

