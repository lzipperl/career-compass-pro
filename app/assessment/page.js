'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { questions, ratingLabels, QUESTIONS_PER_PAGE } from '@/lib/questions';
import { calculateScores } from '@/lib/scoring';

export default function AssessmentPage() {
  const router = useRouter();
  const [responses, setResponses] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [phase, setPhase] = useState('questions'); // 'questions' | 'top3'
  const [topThree, setTopThree] = useState([]);

  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE);
  const startIdx = currentPage * QUESTIONS_PER_PAGE;
  const endIdx = Math.min(startIdx + QUESTIONS_PER_PAGE, questions.length);
  const currentQuestions = questions.slice(startIdx, endIdx);
  const progress = ((Object.keys(responses).length) / questions.length) * 100;

  const allAnswered = Object.keys(responses).length === questions.length;
  const pageComplete = currentQuestions.every(q => responses[q.id] !== undefined);

  const handleRate = (questionId, rating) => {
    setResponses(prev => ({ ...prev, [questionId]: rating }));
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (allAnswered) {
      setPhase('top3');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleTopThree = (id) => {
    setTopThree(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleSubmit = () => {
    const results = calculateScores(responses, topThree);
    // Store in sessionStorage for results page
    sessionStorage.setItem('careerCompassResults', JSON.stringify({
      responses,
      topThree,
      results,
    }));
    router.push('/results');
  };

  if (phase === 'top3') {
    // Get top-rated questions (rated 5 or 6) for easy selection
    const highRated = questions
      .filter(q => responses[q.id] >= 5)
      .sort((a, b) => responses[b.id] - responses[a.id]);
    const otherQuestions = questions.filter(q => responses[q.id] < 5);

    return (
      <div className="top3-section">
        <div className="container-narrow">
          <div className="glass-card animate-fade-in-up" style={{ marginBottom: '24px', textAlign: 'center' }}>
            <div className="badge" style={{ marginBottom: '16px' }}>Final Step</div>
            <h2>Select Your <span className="text-gradient">Top 3</span> Statements</h2>
            <p className="text-muted" style={{ marginTop: '12px' }}>
              Choose the 3 statements that are MOST true for you. These receive bonus points in the scoring.
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', marginTop: '8px' }}>
              {topThree.length}/3 selected
            </p>
          </div>

          {highRated.length > 0 && (
            <>
              <h3 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Your Highest Rated
              </h3>
              <div className="top3-grid" style={{ marginBottom: '32px' }}>
                {highRated.map((q, i) => (
                  <div
                    key={q.id}
                    className={`top3-item ${topThree.includes(q.id) ? 'selected' : ''} animate-slide-in`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                    onClick={() => toggleTopThree(q.id)}
                  >
                    <div className="check">{topThree.includes(q.id) ? '✓' : ''}</div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginBottom: '4px' }}>
                        Q{q.id} · Rated {responses[q.id]}/6
                      </div>
                      <div className="item-text">{q.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {otherQuestions.length > 0 && (
            <>
              <h3 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                All Other Statements
              </h3>
              <div className="top3-grid">
                {otherQuestions.map((q, i) => (
                  <div
                    key={q.id}
                    className={`top3-item ${topThree.includes(q.id) ? 'selected' : ''}`}
                    onClick={() => toggleTopThree(q.id)}
                  >
                    <div className="check">{topThree.includes(q.id) ? '✓' : ''}</div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                        Q{q.id} · Rated {responses[q.id]}/6
                      </div>
                      <div className="item-text">{q.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div style={{ marginTop: '32px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => { setPhase('questions'); setCurrentPage(totalPages - 1); }}>
              ← Back to Questions
            </button>
            <button
              className="btn btn-primary btn-large"
              disabled={topThree.length !== 3}
              onClick={handleSubmit}
              id="submit-assessment-btn"
            >
              View My Results →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment-page">
      <div className="container-narrow">
        {/* Progress */}
        <div className="glass-card animate-fade-in" style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span className="text-muted" style={{ fontSize: '0.85rem' }}>Progress</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
              {Object.keys(responses).length}/{questions.length} answered
            </span>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Questions */}
        {currentQuestions.map((q, idx) => (
          <div key={q.id} className="glass-card question-card animate-fade-in-up" style={{ marginBottom: '20px', animationDelay: `${idx * 0.1}s` }}>
            <div className="question-header">
              <div className="question-counter">Question {q.id} of {questions.length}</div>
              <div className="question-text">{q.text}</div>
            </div>
            <div className="rating-group">
              {[1, 2, 3, 4, 5, 6].map(rating => (
                <button
                  key={rating}
                  className={`rating-btn ${responses[q.id] === rating ? 'active' : ''}`}
                  onClick={() => handleRate(q.id, rating)}
                  id={`q${q.id}-rating-${rating}`}
                >
                  {rating}
                  <span className="rating-label">{ratingLabels[rating].split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Navigation */}
        <div className="question-nav">
          <button
            className="btn btn-secondary"
            onClick={handlePrev}
            disabled={currentPage === 0}
          >
            ← Previous
          </button>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!pageComplete}
            id="next-page-btn"
          >
            {currentPage === totalPages - 1 && allAnswered ? 'Select Top 3 →' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
