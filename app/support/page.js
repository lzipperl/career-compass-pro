'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SupportPage() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const upiId = '8427367537@ybl';

  // Generate UPI QR code URL using a free QR API
  const upiLink = `upi://pay?pa=${upiId}&pn=CareerCompass%20Pro&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="support-page">
      <div className="container-narrow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="glass-card support-card animate-fade-in-up">
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>💛</div>
          <h2>
            Support <span className="text-gradient">CareerCompass Pro</span>
          </h2>
          <p className="text-muted" style={{ marginTop: '12px', marginBottom: '24px' }}>
            Our assessment and AI report are completely free. If you found the insights helpful, 
            consider supporting us with a voluntary contribution of any amount.
          </p>

          {/* QR Code */}
          <div className="qr-container">
            <img
              src={qrUrl}
              alt="UPI QR Code for payment"
              width={200}
              height={200}
              id="upi-qr-code"
            />
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '12px' }}>
            Scan with any UPI app (GPay, PhonePe, Paytm)
          </p>

          {/* UPI ID */}
          <div style={{ marginTop: '20px' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Or pay directly to UPI ID:</p>
            <div className="upi-id" onClick={handleCopy} style={{ cursor: 'pointer' }}>
              {upiId}
              <span style={{ marginLeft: '8px', fontSize: '0.8rem' }}>
                {copied ? '✅ Copied!' : '📋'}
              </span>
            </div>
          </div>

          {/* Thank you note */}
          <div style={{
            marginTop: '32px',
            padding: '20px',
            background: 'rgba(212, 168, 67, 0.08)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(212, 168, 67, 0.2)',
          }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              🙏 Every contribution, no matter how small, helps us keep this platform free and continue improving the AI analysis.
            </p>
          </div>

          {/* Back buttons */}
          <div style={{ marginTop: '32px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={() => router.push('/report')}>
              ← Back to Report
            </button>
            <button className="btn btn-outline" onClick={() => router.push('/')}>
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
