import React from 'react';
import heroImage from './landing-assets/hero.webp';
import './LandingPage.css';

export default function LandingPage({ onLogin, onSignup }) {
  return (
    <div className="mk-landing">
      <div className="mk-top">
        <header className="mk-nav mk-container">
          <a className="mk-brand" href="#home" aria-label="Manochikitsak home">
            <span className="mk-logo" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></span>
            <span>Manochikitsak<small>मनोचिकित्सक</small></span>
          </a>
          <nav className="mk-navlinks" aria-label="Main navigation">
            <a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#about">About</a><a href="#faq">FAQ</a>
          </nav>
          <div className="mk-nav-actions">
            <button className="mk-login" type="button" onClick={onLogin}>Sign in</button>
            <button className="mk-button mk-button-small" type="button" onClick={onSignup}>Get started</button>
          </div>
          <details className="mk-mobile-nav">
            <summary aria-label="Open navigation"><span></span><span></span><span></span></summary>
            <nav aria-label="Mobile navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#about">About</a><a href="#faq">FAQ</a><button type="button" onClick={onLogin}>Sign in</button></nav>
          </details>
        </header>
    
        <main id="home">
          <section className="mk-hero mk-container">
            <div className="mk-hero-copy">
              <div className="mk-kicker"><span className="mk-spark" aria-hidden="true">✳</span> AI-POWERED EMOTIONAL WELLNESS</div>
              <h1>A quiet space<br />for <em>your mind.</em></h1>
              <p>Whatever is on your mind, begin with a conversation. Manochikitsak helps you express your thoughts, reflect on your emotions, and understand yourself a little better.</p>
              <div className="mk-hero-actions">
                <button className="mk-button" type="button" onClick={onSignup}>Start a conversation</button>
                <a className="mk-secondary" href="#how-it-works"><span className="mk-play" aria-hidden="true">▶</span> See how it works</a>
              </div>
              <div className="mk-hero-note"><span className="mk-tiny-flower">✿</span> Your journey, at your own pace.</div>
            </div>
            <div className="mk-hero-visual">
              <div className="mk-photo">
                <img src={heroImage} alt="A person taking a quiet moment by a sunlit window" />
                <span className="mk-photo-note">A moment for yourself.</span>
              </div>
              <div className="mk-chat-float">
                <div className="mk-chat-top"><span className="mk-mini-logo">✳</span><div><strong>Manochikitsak</strong><span>Example conversation</span></div></div>
                <p className="mk-example-user">I've had a lot on my mind lately.</p>
                <p className="mk-example-ai">We can take it one thought at a time. What's been on your mind?</p>
              </div>
              <div className="mk-orbit" aria-hidden="true">✳</div>
            </div>
          </section>
          <section className="mk-reassurance mk-container" aria-label="Platform highlights">
            <div><span className="mk-line-icon">♡</span><span><strong>Meaningful conversations</strong><small>Share what you're feeling</small></span></div>
            <div><span className="mk-line-icon">◎</span><span><strong>Continuity across sessions</strong><small>Build on previous reflections</small></span></div>
            <div><span className="mk-line-icon">✿</span><span><strong>Personal insights</strong><small>Understand patterns in your thoughts</small></span></div>
          </section>
        </main>
      </div>
    
      <section className="mk-section mk-container" id="features">
        <div className="mk-section-heading">
          <div className="mk-kicker">DESIGNED AROUND YOU</div>
          <h2>More than a <em>conversation.</em></h2>
          <p>Turn everyday thoughts into moments of self-awareness, with tools that help you reflect.</p>
        </div>
        <div className="mk-features">
          <article className="mk-feature mk-feature-1">
            <span className="mk-feature-icon">⌁</span><h3>AI conversations</h3><p>A supportive AI companion for open-ended conversations about your thoughts and feelings.</p>
            <div className="mk-feature-visual mk-message-visual"><span>What would you like to talk about today?</span><span>I'd like to reflect on my week.</span></div>
          </article>
          <article className="mk-feature mk-feature-2">
            <span className="mk-feature-icon">◎</span><h3>Context that continues</h3><p>Relevant takeaways from past sessions help the AI pick up where you left off.</p>
            <div className="mk-feature-visual mk-memory-viz"><span>Previous session</span><i></i><span>Today's conversation</span></div>
          </article>
          <article className="mk-feature mk-feature-3">
            <span className="mk-feature-icon">✳</span><h3>SWOT reflection</h3><p>After a session, explore AI-generated strengths, challenges, opportunities, and potential concerns.</p>
            <div className="mk-feature-visual mk-swot-mini"><span>S</span><span>W</span><span>O</span><span>T</span></div>
          </article>
          <article className="mk-feature mk-feature-4">
            <span className="mk-feature-icon">◔</span><h3>Mood insights</h3><p>Revisit previous session summaries and indicative mood scores in your reflection history.</p>
            <div className="mk-feature-visual mk-mood-mini"><div><span>Example mood score</span><strong>7<small>/10</small></strong></div><span className="mk-meter"><i></i></span></div>
          </article>
        </div>
      </section>
    
      <section className="mk-demo-section" id="how-it-works">
        <div className="mk-container mk-demo-grid">
          <div className="mk-demo-copy">
            <div className="mk-kicker">YOUR WELLNESS JOURNEY</div>
            <h2>One conversation.<br /><em>New perspective.</em></h2>
            <p>Taking time for your mind doesn't need to be complicated. Here's how the experience works.</p>
            <ol className="mk-steps">
              <li><span className="mk-step-icon">✳</span><div><h3>Find your space</h3><p>Create your account and open your AI companion.</p></div></li>
              <li><span className="mk-step-icon">♡</span><div><h3>Talk about what's on your mind</h3><p>Share at your own pace, and end your session when you're ready.</p></div></li>
              <li><span className="mk-step-icon">◎</span><div><h3>Reflect and revisit</h3><p>Explore your session recap, SWOT reflection and indicative mood score on your dashboard.</p></div></li>
            </ol>
            <button className="mk-button" type="button" onClick={onSignup}>Begin your journey</button>
          </div>
          <div className="mk-demo-window">
            <div className="mk-demo-header"><div className="mk-demo-name"><span className="mk-mini-logo">✳</span> Manochikitsak</div><span className="mk-demo-tag">Example reflection</span></div>
            <div className="mk-demo-body">
              <div className="mk-demo-title"><div><small>YOUR REFLECTION</small><h3>A moment to look inward</h3></div><span className="mk-mood-pill">Mood · 7/10</span></div>
              <p className="mk-demo-desc">You explored ways to make time for yourself amid a busy week, and noticed that taking small breaks felt helpful.</p>
              <div className="mk-demo-swot">
                <div><span>STRENGTHS</span><p>Recognizing when you need a break</p></div>
                <div><span>WEAKNESSES</span><p>Putting your own needs last</p></div>
                <div><span>OPPORTUNITIES</span><p>Making space for a daily check-in</p></div>
                <div><span>THREATS</span><p>Overcommitting to your schedule</p></div>
              </div>
              <div className="mk-demo-tags"><span>Self-care</span><span>Work-life balance</span></div>
              <p className="mk-demo-footnote">Illustrative AI-generated insight, not a clinical assessment.</p>
            </div>
          </div>
        </div>
      </section>
    
      <section className="mk-section mk-container mk-life-section" id="everyday-support">
        <div className="mk-section-heading">
          <div className="mk-kicker">WELLNESS IN EVERYDAY LIFE</div>
          <h2>Whatever life brings, <em>start here.</em></h2>
          <p>Use your conversation space to explore the experiences that are on your mind, from the ordinary to the overwhelming.</p>
        </div>
        <div className="mk-life-grid">
          <article className="mk-life-card">
            <div className="mk-life-symbol mk-life-lavender">☼</div>
            <h3>Work &amp; study pressure</h3>
            <p>Talk through a busy schedule, deadlines, decisions and the feeling of having too much on your plate.</p>
            <div className="mk-prompt-example"><span>Conversation starter</span><p>“I have so much to do and don't know where to begin.”</p></div>
          </article>
          <article className="mk-life-card">
            <div className="mk-life-symbol mk-life-peach">♡</div>
            <h3>Relationships &amp; emotions</h3>
            <p>Put complicated feelings into words and reflect on the interactions that stay with you.</p>
            <div className="mk-prompt-example"><span>Conversation starter</span><p>“I want to understand why that conversation affected me.”</p></div>
          </article>
          <article className="mk-life-card">
            <div className="mk-life-symbol mk-life-sage">✿</div>
            <h3>Personal growth</h3>
            <p>Consider your strengths, recurring challenges, and small opportunities to make space for yourself.</p>
            <div className="mk-prompt-example"><span>Conversation starter</span><p>“I've been thinking about what I want to change in my life.”</p></div>
          </article>
        </div>
        <div className="mk-life-action"><button className="mk-button" type="button" onClick={onSignup}>Find your own starting point</button></div>
      </section>
    
      <section className="mk-continuity" id="intelligence">
        <div className="mk-container mk-continuity-grid">
          <div className="mk-continuity-visual">
            <div className="mk-context-header"><span className="mk-mini-logo">✳</span><div><strong>Conversational memory</strong><small>Illustrative example</small></div></div>
            <div className="mk-context-list">
              <div><span className="mk-context-dot mk-dot-lavender"></span><div><strong>Earlier reflection</strong><p>Noticed that short breaks felt grounding.</p></div></div>
              <div><span className="mk-context-dot mk-dot-peach"></span><div><strong>Recent reflection</strong><p>Wanted to make time for a personal project.</p></div></div>
            </div>
            <div className="mk-context-connector" aria-hidden="true"></div>
            <div className="mk-context-result"><span className="mk-mini-logo">✳</span><div><strong>A new conversation, with context</strong><p>“Last time, you mentioned wanting more time for yourself. How has that been going?”</p></div></div>
            <div className="mk-context-caption">Relevant memories from up to three previous sessions.</div>
          </div>
          <div className="mk-continuity-copy">
            <div className="mk-kicker">CONTEXT THAT MAKES SENSE</div>
            <h2>You don't have to <em>start from scratch.</em></h2>
            <p>Manochikitsak connects conversations with relevant takeaways from your earlier sessions. That means your reflection history can help shape the context of a new conversation.</p>
            <div className="mk-context-benefits">
              <div><span>◎</span><div><h3>Selective context</h3><p>Session takeaways provide context, rather than relying on a conversation in isolation.</p></div></div>
              <div><span>✿</span><div><h3>Meaningful reflection records</h3><p>Revisit session summaries, key points, SWOT insights and topic tags from your dashboard.</p></div></div>
            </div>
            <p className="mk-context-note">AI-generated reflections may be incomplete or inaccurate. Use them as prompts for your own thinking, not as diagnoses.</p>
          </div>
        </div>
      </section>
    
      <section className="mk-section mk-about mk-container" id="about">
        <div className="mk-about-art" aria-hidden="true">
          <div className="mk-art-sun"></div><div className="mk-art-hill one"></div><div className="mk-art-hill two"></div><div className="mk-art-hill three"></div>
          <div className="mk-art-quote">“Small moments<br />of reflection<br />can make space<br />for growth.”</div>
        </div>
        <div className="mk-about-copy">
          <div className="mk-kicker">THE PURPOSE BEHIND MANOCHIKITSAK</div>
          <h2>Built for <em>self-discovery.</em></h2>
          <p>Manochikitsak brings together conversational AI and structured reflection to make exploring your thoughts more approachable.</p>
          <p>Developed as a full-stack internship project at Bharat Space Education Research Center (BSERC), it connects AI conversations with a personal reflection history.</p>
          <a className="mk-text-link" href="https://github.com/HkTechMaster/mental-health-app" target="_blank" rel="noopener noreferrer">Explore the open-source project</a>
          <div className="mk-disclaimer"><span>♡</span><p><strong>A companion, not a clinician.</strong> Manochikitsak is an AI self-reflection tool, not a substitute for diagnosis, therapy or professional care. AI responses can be inaccurate.</p></div>
        </div>
      </section>
    
      <section className="mk-faq-section" id="faq">
        <div className="mk-container mk-faq-grid">
          <div><div className="mk-kicker">A LITTLE CLARITY</div><h2>Questions on<br /><em>your mind?</em></h2></div>
          <div className="mk-faq-list">
            <details><summary>What is Manochikitsak?<span>+</span></summary><p>An AI-powered web application for emotional wellness conversations and structured psychological self-reflection.</p></details>
            <details><summary>Does it remember earlier conversations?<span>+</span></summary><p>It can use relevant takeaways from up to three previous sessions to inform a new conversation. Memories and session reflections are stored by the application.</p></details>
            <details><summary>What do I get after a session?<span>+</span></summary><p>When you end a chat, the application can generate a reflection with key points, SWOT insights and an indicative mood score on your dashboard.</p></details>
            <details><summary>Can it replace a mental health professional?<span>+</span></summary><p>No. Manochikitsak does not diagnose conditions, provide professional treatment or offer emergency support. Seek qualified human support for clinical or urgent concerns.</p></details>
          </div>
        </div>
      </section>
    
      <section className="mk-final-cta mk-container">
        <div className="mk-cta-inner"><div className="mk-cta-decoration" aria-hidden="true">✳</div><h2>Make a little time <em>for you.</em></h2><p>Start with a conversation. Take the next step at your own pace.</p><button className="mk-button" type="button" onClick={onSignup}>Get started</button></div>
      </section>
    
      <footer className="mk-footer">
        <div className="mk-container mk-footer-top">
          <div><a className="mk-brand" href="#home"><span className="mk-logo" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></span><span>Manochikitsak<small>A quiet space for your mind</small></span></a></div>
          <nav aria-label="Footer"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#about">About</a><a href="#faq">FAQ</a><a href="https://github.com/HkTechMaster/mental-health-app" target="_blank" rel="noopener noreferrer">GitHub</a></nav>
        </div>
        <div className="mk-container mk-footer-bottom"><span>© 2026 Manochikitsak <span className="mk-credit">· Made by <strong>Hitesh Khutela</strong></span></span><span>AI-assisted self-reflection • Not professional mental health care.</span></div>
      </footer>
    </div>
  );
}
