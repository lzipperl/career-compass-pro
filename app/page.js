'use client';

import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge animate-fade-in-up">
            ✦ Powered by Edgar Schein&apos;s Framework
          </div>
          <h1 className="animate-fade-in-up delay-1">
            Discover Your <span className="text-gradient">Career Anchor</span>
          </h1>
          <p className="animate-fade-in-up delay-2">
            Take the scientifically-validated Career Orientations Inventory to uncover what truly drives your career decisions. Get AI-powered, personalized career guidance in minutes.
          </p>
          <div className="animate-fade-in-up delay-3" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary btn-large"
              onClick={() => router.push('/assessment')}
              id="start-assessment-btn"
            >
              Start Free Assessment →
            </button>
          </div>
          <p className="animate-fade-in-up delay-4" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '16px' }}>
            40 questions · 10 minutes · Completely free
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="container" style={{ paddingBottom: '80px' }}>
        <div className="features-grid">
          <div className="glass-card feature-card animate-fade-in-up delay-1">
            <span className="feature-icon">🎯</span>
            <h3>Schein&apos;s 8 Career Anchors</h3>
            <p>Based on Edgar Schein&apos;s Career Orientations Inventory — a gold standard in organizational psychology used by Fortune 500 companies worldwide.</p>
          </div>
          <div className="glass-card feature-card animate-fade-in-up delay-2">
            <span className="feature-icon">🤖</span>
            <h3>AI-Powered Analysis</h3>
            <p>Our AI engine generates deeply personalized career guidance reports — analyzing your unique anchor profile, potential friction points, and strategic career moves.</p>
          </div>
          <div className="glass-card feature-card animate-fade-in-up delay-3">
            <span className="feature-icon">📊</span>
            <h3>Visual Score Breakdown</h3>
            <p>Interactive radar charts and detailed score breakdowns help you visualize where your career motivations truly lie across all 8 dimensions.</p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="container" style={{ paddingBottom: '100px' }}>
        <h2 className="text-center" style={{ marginBottom: '48px' }}>
          How It <span className="text-gradient">Works</span>
        </h2>
        <div className="features-grid">
          {[
            { step: '01', icon: '📝', title: 'Take the Assessment', desc: 'Answer 40 carefully crafted questions from Schein\'s Career Orientations Inventory on a 1-6 scale.' },
            { step: '02', icon: '📈', title: 'View Your Results', desc: 'See your scores across all 8 career anchors with an interactive radar chart and detailed breakdown.' },
            { step: '03', icon: '🧠', title: 'Get AI Guidance', desc: 'Receive a personalized AI-generated career counseling report with actionable strategies and insights.' },
          ].map((item, i) => (
            <div key={i} className="glass-card feature-card">
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 700, letterSpacing: '2px', marginBottom: '8px' }}>
                STEP {item.step}
              </div>
              <span className="feature-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '40px 24px',
        borderTop: '1px solid var(--border-glass)',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        position: 'relative',
        zIndex: 1,
      }}>
        <p>CareerCompass Pro — Built on Edgar Schein&apos;s Career Anchor Theory</p>
        <p style={{ marginTop: '8px', opacity: 0.6 }}>
          This assessment is for educational and self-reflection purposes.
        </p>
      </footer>
    </main>
  );
}
