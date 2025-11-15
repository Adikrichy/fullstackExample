import { useState } from 'react';
import '../styles/Conditional.css';

interface LoginProps {
  onLogin: () => void;
}

interface LogoutProps {
  onLogout: () => void;
  username: string;
}

function Login({ onLogin }: LoginProps) {
  return (
    <div className="auth-box">
      <h3>Please Login</h3>
      <button onClick={onLogin} className="auth-button">
        Login
      </button>
    </div>
  );
}

function Logout({ onLogout, username }: LogoutProps) {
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
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const username: string = "Adilzhan";

  return (
    <div className="conditional-container">
      <h2>Conditional Rendering</h2>
      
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
