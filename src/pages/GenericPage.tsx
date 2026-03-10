import { Link } from 'react-router-dom';

interface GenericPageProps {
  title: string;
}

const GenericPage = ({ title }: GenericPageProps) => {
  return (
    <header className="hero" style={{ padding: '10rem 0 6rem', textAlign: 'center', minHeight: '50vh', display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-light)', overflow: 'hidden', position: 'relative' }}>
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      <div className="container hero-container" style={{ gridTemplateColumns: '1fr' }}>
        <div className="hero-content" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ margin: '0 auto 1.5rem' }}>
            <span className="badge-dot"></span> IndusFinance
          </div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>{title}</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Welcome to the {title} page. This section contains detailed interactive features specific to {title.toLowerCase()}.
          </p>
          <div className="hero-actions" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <Link to="/" className="btn btn-secondary btn-large"><i className="fa-solid fa-arrow-left"></i> Back to Home</Link>
            <Link to="/apply" className="btn btn-primary btn-large glow-effect">Apply Now <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default GenericPage;
