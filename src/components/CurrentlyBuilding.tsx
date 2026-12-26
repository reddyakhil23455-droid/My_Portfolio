import { CURRENTLY_LEARNING } from '../data/portfolioData';

export function CurrentlyBuilding() {
  return (
    <section id="learning" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Continuous Growth</p>
          <h2 className="section-title">What I&apos;m Learning Now</h2>
          <p className="section-subtitle">
            Active engineering focus areas as I bridge academic foundations toward production-grade backend development.
          </p>
        </div>

        <div className="grid-2">
          {CURRENTLY_LEARNING.map((item) => (
            <div key={item.area} className="card card-interactive">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <h3 style={{ margin: 0, fontSize: '1.06rem', fontFamily: 'var(--font-display)' }}>
                  {item.area}
                </h3>
                <span className="badge">{item.status}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
