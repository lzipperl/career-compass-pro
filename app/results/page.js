'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { anchorData, anchorOrder } from '@/lib/anchorData';

function RadarChart({ normalizedScores }) {
  const size = 400;
  const center = size / 2;
  const levels = 5;
  const anchors = anchorOrder;
  const angleStep = (2 * Math.PI) / anchors.length;

  const getPoint = (index, value) => {
    const angle = angleStep * index - Math.PI / 2;
    const radius = (value / 100) * (size * 0.4);
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  // Grid lines
  const gridLines = [];
  for (let l = 1; l <= levels; l++) {
    const points = anchors.map((_, i) => getPoint(i, (l / levels) * 100));
    const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
    gridLines.push(
      <path key={`grid-${l}`} d={path} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
    );
  }

  // Axis lines
  const axisLines = anchors.map((_, i) => {
    const p = getPoint(i, 100);
    return <line key={`axis-${i}`} x1={center} y1={center} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />;
  });

  // Data polygon
  const dataPoints = anchors.map((code, i) => getPoint(i, normalizedScores[code] || 0));
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  // Labels
  const labels = anchors.map((code, i) => {
    const p = getPoint(i, 120);
    return (
      <text
        key={`label-${code}`}
        x={p.x}
        y={p.y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="var(--text-secondary)"
        fontSize="11"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        {anchorData[code].shortName}
      </text>
    );
  });

  // Score dots
  const dots = dataPoints.map((p, i) => (
    <circle
      key={`dot-${i}`}
      cx={p.x}
      cy={p.y}
      r="5"
      fill="var(--accent-gold)"
      stroke="#0a0e27"
      strokeWidth="2"
      style={{ animation: `fadeIn 0.5s ease ${i * 0.1}s forwards`, opacity: 0 }}
    />
  ));

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="radar-svg">
      {gridLines}
      {axisLines}
      <path
        d={dataPath}
        fill="rgba(212, 168, 67, 0.15)"
        stroke="var(--accent-gold)"
        strokeWidth="2.5"
        style={{ animation: 'fadeIn 0.8s ease forwards', opacity: 0 }}
      />
      {dots}
      {labels}
    </svg>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('careerCompassResults');
    if (!stored) {
      router.push('/');
      return;
    }
    setData(JSON.parse(stored));
  }, [router]);

  if (!data) return (
    <div className="loading-container">
      <div className="spinner" />
      <p className="loading-text">Loading results...</p>
    </div>
  );

  const { results } = data;
  const { ranked, primary, secondary, normalizedScores } = results;

  const handleGenerateReport = () => {
    router.push('/report');
  };

  return (
    <div className="results-page">
      <div className="container-narrow">
        <div className="text-center animate-fade-in-up" style={{ marginBottom: '40px' }}>
          <div className="badge" style={{ marginBottom: '16px' }}>Assessment Complete</div>
          <h1>Your Career <span className="text-gradient">Anchor Profile</span></h1>
          <p className="text-muted" style={{ marginTop: '12px' }}>
            Based on Edgar Schein&apos;s Career Orientations Inventory
          </p>
        </div>

        {/* Radar Chart */}
        <div className="glass-card animate-fade-in-up delay-1" style={{ marginBottom: '32px' }}>
          <div className="radar-container">
            <RadarChart normalizedScores={normalizedScores} />
          </div>
        </div>

        {/* Primary & Secondary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <div className="glass-card anchor-highlight animate-fade-in-up delay-2">
            <div className="anchor-label">🏆 Primary Anchor</div>
            <h3>{anchorData[primary.code].icon} {primary.name}</h3>
            <div className="score-value" style={{ margin: '8px 0' }}>{primary.score.toFixed(1)}</div>
            <p>{anchorData[primary.code].description}</p>
          </div>
          <div className="glass-card anchor-highlight animate-fade-in-up delay-3" style={{ borderLeftColor: 'var(--accent-blue)' }}>
            <div className="anchor-label" style={{ color: 'var(--accent-blue)' }}>🥈 Secondary Anchor</div>
            <h3>{anchorData[secondary.code].icon} {secondary.name}</h3>
            <div className="score-value" style={{ margin: '8px 0', color: 'var(--accent-blue)' }}>{secondary.score.toFixed(1)}</div>
            <p>{anchorData[secondary.code].description}</p>
          </div>
        </div>

        {/* All Scores */}
        <div className="glass-card animate-fade-in-up delay-4" style={{ marginBottom: '40px' }}>
          <h3 style={{ marginBottom: '24px' }}>All Anchor Scores</h3>
          <div className="scores-grid">
            {ranked.map((anchor, i) => (
              <div key={anchor.code} className="score-card glass-card" style={{ padding: '16px' }}>
                <div className="score-icon">{anchorData[anchor.code].icon}</div>
                <div className="score-info">
                  <div className="score-name">{anchor.name}</div>
                  <div className="score-value" style={{ fontSize: '1.2rem' }}>{anchor.score.toFixed(1)}</div>
                  <div className="score-bar-bg">
                    <div
                      className="score-bar-fill"
                      style={{
                        width: `${normalizedScores[anchor.code]}%`,
                        background: anchorData[anchor.code].gradient,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center" style={{ marginBottom: '40px' }}>
          <button
            className="btn btn-primary btn-large"
            onClick={handleGenerateReport}
            id="generate-report-btn"
          >
            🧠 Generate AI Career Report →
          </button>
          <p className="text-muted" style={{ marginTop: '12px', fontSize: '0.85rem' }}>
            Get personalized career guidance based on your anchor profile
          </p>
        </div>
      </div>
    </div>
  );
}
