import React from 'react';
import heroImage from './landing-assets/hero.webp';
import './AuthShell.css';

export default function AuthShell({ children, mode, onBack, onLogin, onSignup }) {
  return (
    <div className="mk-auth-shell">
      <section className="mk-auth-story">
        <img src={heroImage} alt="A peaceful moment in a sunlit room" />
        <div className="mk-auth-overlay" />
        <button type="button" className="mk-auth-brand" onClick={onBack}>
          <span className="mk-auth-mark" aria-hidden="true">✳</span>
          <span>Manochikitsak<small>मनोचिकित्सक</small></span>
        </button>
        <div className="mk-auth-story-content">
          <span className="mk-auth-story-line">A QUIET SPACE FOR YOUR MIND</span>
          <h1>Make space<br />to <em>feel heard.</em></h1>
          <p>Begin with a conversation. Discover a moment of clarity, one reflection at a time.</p>
          <div className="mk-auth-story-credit">Made by <strong>Hitesh Khutela</strong></div>
        </div>
      </section>
      <main className="mk-auth-main">
        <div className="mk-auth-topline">
          <button type="button" className="mk-auth-backlink" onClick={onBack}>Back to home</button>
          <span>AI-powered emotional wellness</span>
        </div>
        <div className="mk-auth-content">
          <div className="mk-auth-card">
            <div className="mk-auth-form-brand"><span className="mk-auth-mark" aria-hidden="true">✳</span> Manochikitsak</div>
            <div className="mk-auth-mode-tabs" role="group" aria-label="Account screens">
              <button type="button" aria-current={mode === 'login' ? 'page' : undefined} onClick={onLogin}>Sign in</button>
              <button type="button" aria-current={mode === 'signup' ? 'page' : undefined} onClick={onSignup}>Create account</button>
            </div>
            <div className="mk-auth-existing">{children}</div>
          </div>
        </div>
        <p className="mk-auth-bottom">AI-assisted self-reflection · Not professional mental health care.</p>
      </main>
    </div>
  );
}
