import { SupportForm } from '@/components/SupportForm';

export default function RequestSupportPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Request Support</h1>
          <p>
            Submit a support request and NRTS will record the request and notify the support desk by email.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="support-form-wrap">
            <SupportForm />
          </div>
        </div>
      </section>
    </>
  );
}
