import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import ForgotPassword from './ForgotPassword';
import Chat from './Chat';
import Dashboard from './Dashboard';
import About from './About';
import './App.css';
import LandingPage from './LandingPage';
import AuthShell from './AuthShell';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [showLanding, setShowLanding] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [currentPage, setCurrentPage] = useState('chat');

  function openAuth(signup = false) {
    setShowForgotPassword(false);
    setShowSignup(signup);
    setShowLanding(false);
    window.scrollTo(0, 0);
  }

  function goHome() {
    setShowSignup(false);
    setShowForgotPassword(false);
    setShowLanding(true);
    window.scrollTo(0, 0);
  }

  function handleAuthenticatedToken(nextToken) {
    setToken(nextToken);
    if (!nextToken) {
      setCurrentPage('chat');
      goHome();
    }
  }

  function renderAuthScreen() {
    if (showForgotPassword) {
      return <ForgotPassword setShowForgotPassword={setShowForgotPassword} />;
    }
    if (showSignup) {
      return <Signup setShowSignup={setShowSignup} />;
    }
    return (
      <Login
        setToken={setToken}
        setShowSignup={setShowSignup}
        setShowForgotPassword={setShowForgotPassword}
      />
    );
  }

  function renderLoggedInScreen() {
    if (currentPage === 'dashboard') {
      return <Dashboard setToken={handleAuthenticatedToken} currentPage={currentPage} setCurrentPage={setCurrentPage} />;
    }
    if (currentPage === 'about') {
      return <About setToken={handleAuthenticatedToken} currentPage={currentPage} setCurrentPage={setCurrentPage} />;
    }
    return <Chat setToken={handleAuthenticatedToken} currentPage={currentPage} setCurrentPage={setCurrentPage} />;
  }

  if (token) return <div>{renderLoggedInScreen()}</div>;

  if (showLanding) {
    return <LandingPage onLogin={() => openAuth(false)} onSignup={() => openAuth(true)} />;
  }

  return (
    <AuthShell
      mode={showForgotPassword ? 'reset' : showSignup ? 'signup' : 'login'}
      onBack={goHome}
      onLogin={() => openAuth(false)}
      onSignup={() => openAuth(true)}
    >
      {renderAuthScreen()}
    </AuthShell>
  );
}

export default App;
