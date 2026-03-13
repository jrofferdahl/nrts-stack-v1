import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-title">NRTS</div>
          <p className="footer-copy">
            National Radio Technical Support provides calm, engineer-led support for radio stations,
            station groups, and broadcast engineers.
          </p>
        </div>

        <div>
          <div className="footer-title">Contact</div>
          <p className="footer-copy">
            Email: <a href="mailto:support@obsisupport.com">support@obsisupport.com</a>
            <br />
            Support intake available 24/7.
          </p>
        </div>

        <div>
          <div className="footer-title">Quick Links</div>
          <p className="footer-copy">
            <Link href="/request-support">Request Support</Link>
            <br />
            <Link href="/services">Services</Link>
            <br />
            <Link href="/about">About</Link>
          </p>
        </div>
      </div>

      <div className="container footer-bottom">© {new Date().getFullYear()} Offerdahl Broadcast Service, Inc. All rights reserved.</div>
    </footer>
  );
}
