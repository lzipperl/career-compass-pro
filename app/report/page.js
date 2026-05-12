'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { anchorData } from '@/lib/anchorData';
import { generateLocalReport } from '@/lib/reportGenerator';

// Simple markdown renderer for the report
function renderMarkdown(text) {
  if (!text) return '';
  let html = text
    .replace(/^## (.*$)/gm, '<h2 class="report-h2">$1</h2>')
    .replace(/^### (.*$)/gm, '<h3 class="report-h3">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/(<\/li>)\n(?=<li>)/g, '$1');

  html = html.replace(/((?:<li>.*?<\/li>\s*)+)/g, '<ul>$1</ul>');
  return `<p>${html}</p>`;
}

export default function ReportPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(true);
  const reportRef = useRef(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('careerCompassResults');
    if (!stored) {
      router.push('/');
      return;
    }
    const parsed = JSON.parse(stored);
    setData(parsed);

    // Generate report instantly using local engine
    const localReport = generateLocalReport(parsed.results);
    setReport(localReport);
    setLoading(false);
  }, [router]);

  const handleDownloadPDF = () => {
    const { results } = data || {};
    const primary = results?.primary;
    const secondary = results?.secondary;

    // Build a clean, print-ready HTML document with inline styles
    const printHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>CareerCompass Pro — Career Report</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', Arial, sans-serif; color: #1a1a2e; line-height: 1.7; padding: 40px; max-width: 800px; margin: 0 auto; }
    .header { text-align: center; border-bottom: 3px solid #d4a843; padding-bottom: 20px; margin-bottom: 30px; }
    .header h1 { font-size: 1.6rem; color: #1a1a2e; margin-bottom: 4px; }
    .header p { color: #666; font-size: 0.9rem; }
    .anchor-box { display: flex; justify-content: center; gap: 40px; margin: 24px 0 32px; padding: 20px; background: #f8f9fa; border-radius: 12px; border: 1px solid #e0e0e0; }
    .anchor-item { text-align: center; }
    .anchor-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; margin-bottom: 6px; }
    .anchor-label.primary { color: #d4a843; }
    .anchor-label.secondary { color: #4A90D9; }
    .anchor-name { font-weight: 700; font-size: 1rem; }
    .anchor-score { font-size: 1.3rem; font-weight: 800; }
    .anchor-score.primary { color: #d4a843; }
    .anchor-score.secondary { color: #4A90D9; }
    h2 { font-size: 1.2rem; color: #8b6914; margin: 28px 0 12px; padding-bottom: 6px; border-bottom: 1px solid #e0e0e0; }
    h3 { font-size: 1.05rem; color: #1a1a2e; margin: 20px 0 10px; }
    p { margin-bottom: 10px; color: #333; font-size: 0.92rem; }
    ul { padding-left: 22px; margin: 10px 0; }
    li { margin-bottom: 6px; color: #333; font-size: 0.92rem; }
    strong { color: #1a1a2e; }
    em { color: #8b6914; }
    hr { border: none; border-top: 1px solid #e0e0e0; margin: 30px 0; }
    .footer { text-align: center; color: #999; font-size: 0.8rem; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; }
    @media print { body { padding: 20px; } @page { margin: 15mm; } }
  </style>
</head>
<body>
  <div class="header">
    <h1>🧭 CareerCompass Pro</h1>
    <p>Schein's Career Anchor Assessment Report</p>
    <p>Generated: ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
  </div>
  <div class="anchor-box">
    <div class="anchor-item">
      <div class="anchor-label primary">Primary Anchor</div>
      <div style="font-size:1.5rem">${anchorData[primary?.code]?.icon || ''}</div>
      <div class="anchor-name">${primary?.name || ''}</div>
      <div class="anchor-score primary">${primary?.score?.toFixed(1) || ''}</div>
    </div>
    <div class="anchor-item">
      <div class="anchor-label secondary">Secondary Anchor</div>
      <div style="font-size:1.5rem">${anchorData[secondary?.code]?.icon || ''}</div>
      <div class="anchor-name">${secondary?.name || ''}</div>
      <div class="anchor-score secondary">${secondary?.score?.toFixed(1) || ''}</div>
    </div>
  </div>
  ${report
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
    .replace(/((?:<li>.*?<\/li>\s*)+)/g, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[huplo])/gm, '<p>')
  }
  <div class="footer">
    <p>This report is based on Edgar Schein's Career Orientations Inventory.</p>
    <p>© ${new Date().getFullYear()} CareerCompass Pro</p>
  </div>
</body>
</html>`;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printHTML);
    printWindow.document.close();
    
    // Wait for fonts to load then trigger print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 500);
    };
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p className="loading-text">Generating your personalized career report...</p>
      </div>
    );
  }

  const { results } = data || {};
  const primary = results?.primary;
  const secondary = results?.secondary;

  return (
    <div className="report-page">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center animate-fade-in-up" style={{ marginBottom: '32px' }}>
          <div className="badge" style={{ marginBottom: '16px' }}>📊 Career Counseling Report</div>
          <h1>Your Career <span className="text-gradient">Counseling Report</span></h1>
          <p className="text-muted" style={{ marginTop: '12px' }}>
            Personalized analysis based on your Schein Career Anchor profile
          </p>
        </div>

        {/* Action buttons */}
        <div className="text-center" style={{ marginBottom: '32px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handleDownloadPDF} id="download-pdf-btn">
            📄 Download PDF Report
          </button>
          <button className="btn btn-secondary" onClick={() => router.push('/results')}>
            ← Back to Results
          </button>
          <button className="btn btn-outline" onClick={() => router.push('/support')}>
            💛 Support Us
          </button>
        </div>

        {/* Report Content */}
        <div ref={reportRef}>
          {/* PDF Header (visible in PDF only) */}
          <div className="pdf-only" style={{ textAlign: 'center', marginBottom: '20px', padding: '20px', borderBottom: '2px solid #d4a843' }}>
            <h1 style={{ fontSize: '1.5rem', color: '#0a0e27' }}>🧭 CareerCompass Pro</h1>
            <p style={{ color: '#666' }}>Schein&apos;s Career Anchor Assessment Report</p>
            <p style={{ color: '#666', fontSize: '0.85rem' }}>Generated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          {/* Anchor Summary Card */}
          {primary && secondary && (
            <div className="glass-card animate-fade-in-up" style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-gold)', marginBottom: '8px' }}>
                    Primary Anchor
                  </div>
                  <div style={{ fontSize: '2rem' }}>{anchorData[primary.code]?.icon}</div>
                  <div style={{ fontWeight: 700, marginTop: '4px' }}>{primary.name}</div>
                  <div style={{ color: 'var(--accent-gold)', fontWeight: 800, fontSize: '1.2rem' }}>{primary.score.toFixed(1)}</div>
                </div>
                <div style={{ textAlign: 'center', flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-blue)', marginBottom: '8px' }}>
                    Secondary Anchor
                  </div>
                  <div style={{ fontSize: '2rem' }}>{anchorData[secondary.code]?.icon}</div>
                  <div style={{ fontWeight: 700, marginTop: '4px' }}>{secondary.name}</div>
                  <div style={{ color: 'var(--accent-blue)', fontWeight: 800, fontSize: '1.2rem' }}>{secondary.score.toFixed(1)}</div>
                </div>
              </div>
            </div>
          )}

          {/* AI Report */}
          <div className="glass-card report-section animate-fade-in-up delay-1">
            <div
              className="report-body"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(report) }}
              style={{ lineHeight: 1.8 }}
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center" style={{ margin: '40px 0' }}>
          <button className="btn btn-primary btn-large" onClick={handleDownloadPDF}>
            📄 Download PDF Report
          </button>
          <div style={{ marginTop: '16px' }}>
            <button className="btn btn-outline" onClick={() => router.push('/support')}>
              💛 Did you find this helpful? Support us!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
