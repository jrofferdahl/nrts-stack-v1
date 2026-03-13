import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Engineer-led support • 24/7 availability • Radio-focused</div>
            <h1>Technical support for radio stations when the problem is real.</h1>
            <p>
              NRTS provides calm, credible technical support for radio stations and broadcast engineers.
              We stabilize first, communicate clearly, and help you get back on the air.
            </p>
            <div className="hero-actions">
              <Link href="/request-support" className="button primary">
                Request Support
              </Link>
              <Link href="/services" className="button secondary">
                View Services
              </Link>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="stat-list">
              <div className="stat-item">
                <div className="stat-label">Coverage</div>
                <div className="stat-value">National radio technical support</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Support model</div>
                <div className="stat-value">Remote support, emergency response, supplemental engineering</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Operating approach</div>
                <div className="stat-value">Stabilize first. Optimize second.</div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What NRTS does</h2>
          <p className="section-copy">
            Built for radio broadcasters, NRTS is designed for the moments when you need practical,
            credible support from people who understand broadcast systems and operational pressure.
          </p>

          <div className="grid-3">
            <article className="card">
              <h3>24/7 emergency support</h3>
              <p>
                Immediate technical support for off-air conditions, critical failures, and urgent operational issues.
              </p>
            </article>

            <article className="card">
              <h3>Remote technical support</h3>
              <p>
                Practical troubleshooting across studio systems, transmission paths, audio infrastructure,
                networked broadcast equipment, and field coordination.
              </p>
            </article>

            <article className="card">
              <h3>Contract and supplemental engineering</h3>
              <p>
                Additional engineering depth for station groups, local engineers, and owners needing extra technical coverage.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container content-grid">
          <div className="content-block">
            <h3>Who this is for</h3>
            <ul className="list">
              <li>Radio station owners and operators</li>
              <li>Multi-market broadcast groups</li>
              <li>Local contract engineers who need backup support</li>
              <li>Stations needing a credible national technical resource</li>
            </ul>
          </div>

          <div className="content-block">
            <h3>How to start</h3>
            <p>
              Use the support request form to send your issue detail directly into the NRTS intake process.
              V1 records the request in the database and emails the support desk immediately.
            </p>
            <div className="hero-actions">
              <Link href="/request-support" className="button primary">
                Start a Support Request
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
