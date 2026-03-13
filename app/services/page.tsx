export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Services</h1>
          <p>
            NRTS is focused on practical technical support for radio broadcasters, with an emphasis on
            real-world response, engineering judgment, and calm communication under pressure.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container grid-3">
          <article className="card">
            <h3>Emergency support</h3>
            <p>
              Immediate response for outages, off-air events, major plant issues, and technical incidents that need active triage.
            </p>
          </article>

          <article className="card">
            <h3>Remote technical support</h3>
            <p>
              Troubleshooting assistance for studio systems, routing, codecs, audio chains, automation,
              remote controls, networking, and transmitter-related coordination.
            </p>
          </article>

          <article className="card">
            <h3>Supplemental engineering</h3>
            <p>
              Additional engineering depth for station groups and local engineers who need extra technical capacity.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
