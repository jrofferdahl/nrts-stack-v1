export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact</h1>
          <p>
            For support intake, use the Request Support page. For general contact, use the email below.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container contact-grid">
          <article className="contact-card">
            <h3>Support Desk</h3>
            <p>
              <a href="mailto:support@obsisupport.com">support@obsisupport.com</a>
            </p>
            <p>Support intake is available 24/7.</p>
          </article>

          <article className="contact-card">
            <h3>Website Intake</h3>
            <p>
              Use the Request Support page to create a support record and notify the support desk.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
