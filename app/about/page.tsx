export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About NRTS</h1>
          <p>
            National Radio Technical Support is built around the idea that radio stations deserve access to
            technically credible support from people who understand broadcast operations, urgency, and consequences.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container grid-2">
          <article className="content-block">
            <h3>Operating philosophy</h3>
            <ul className="list">
              <li>Availability over convenience</li>
              <li>Engineering judgment over scripts</li>
              <li>Real solutions and clear communication</li>
              <li>Respect for local engineers and station staff</li>
            </ul>
          </article>

          <article className="content-block">
            <h3>Brand and legal structure</h3>
            <p>
              NRTS is the operating brand for national radio technical support. Legal copyright attribution remains
              Offerdahl Broadcast Service, Inc.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
