import './globals.css';

export const metadata = {
  title: 'CareerCompass Pro — Schein\'s Career Anchor Assessment',
  description: 'Discover your career anchor with Edgar Schein\'s scientifically-validated Career Orientations Inventory. Get AI-powered personalized career guidance and actionable insights.',
  keywords: 'career anchor, Schein, career assessment, psychometric test, career guidance, career planning',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <nav className="navbar">
          <div className="navbar-inner">
            <a href="/" className="navbar-brand">
              🧭 Career<span>Compass</span> Pro
            </a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
