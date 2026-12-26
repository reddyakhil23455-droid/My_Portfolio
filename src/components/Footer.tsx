import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div>
          <strong style={{ color: 'var(--text-primary)' }}>{PROFILE.name}</strong>
        </div>
      </div>
    </footer>
  );
}
