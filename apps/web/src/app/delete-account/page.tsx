import type { Metadata } from "next";
import "@/components/landing-page.css";
import "../privacy-policy/privacy-policy.css";

export const metadata: Metadata = {
  title: "Request Account Deletion",
  description: "Request deletion of your CB Nest account and associated personal data.",
  alternates: { canonical: "/delete-account" },
  robots: { index: true, follow: true },
};

export default function DeleteAccountPage() {
  const subject = encodeURIComponent("CB Nest account and data deletion request");
  const body = encodeURIComponent(
    "Hello CB Nest Support,\n\nI would like to request deletion of my CB Nest account and associated personal data.\n\nFull name:\nAccount email address or phone number:\nRegistered estate (if applicable):\n\nI understand CB Nest may contact me to verify my identity before processing this request.\n\nThank you."
  );
  const mailto = `mailto:info@cbnestltd.com?subject=${subject}&body=${body}`;

  return (
    <main className="cb-landing cb-policy-page cb-delete-page">
      <header className="site-header policy-site-header">
        <div className="container header-inner">
          <a href="/" className="logo" aria-label="CB Nest home"><img src="/IMG_9873.png" alt="CB Nest Ltd" /></a>
          <nav className="main-nav policy-nav" aria-label="Main navigation">
            <ul><li><a href="/">Home</a></li><li><a href="/#about">About</a></li><li><a href="/#features">Features</a></li><li><a href="/#mobile-apps">Mobile Apps</a></li><li><a href="/#roles">For Your Estate</a></li><li><a href="/#how">How It Works</a></li><li><a href="/#contact">Contact</a></li></ul>
          </nav>
          <a className="policy-header-cta" href="mailto:info@cbnestltd.com">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="policy-hero">
        <div className="container policy-hero-inner">
          <p className="policy-eyebrow">CB NEST · ACCOUNT &amp; DATA CONTROL</p>
          <h1>Request <span>Account Deletion</span></h1>
          <p className="policy-hero-copy">You can ask CB Nest to delete your account and the personal information associated with it. We’ll verify your request and handle it in line with applicable data-protection requirements.</p>
          <div className="policy-meta"><span><i aria-hidden="true" /> Account deletion support</span><span>CB Nest Ltd · Nigeria</span></div>
        </div>
        <div className="policy-hero-mark" aria-hidden="true">CB</div>
      </section>

      <div className="container delete-layout">
        <section className="delete-card">
          <span className="policy-section-kicker">SUBMIT A DELETION REQUEST</span>
          <h2>How to request deletion</h2>
          <p>Send our support team an account deletion request using the button below. Your email app will open with a request template. Complete the account details and send it to us.</p>
          <a className="delete-request-button" href={mailto}>Email an account deletion request <span aria-hidden="true">↗</span></a>
          <p className="delete-email-note">Or email us directly at <a href="mailto:info@cbnestltd.com">info@cbnestltd.com</a> with the subject “CB Nest account and data deletion request”.</p>
          <div className="delete-steps">
            <div><span>01</span><p><strong>Identify your account</strong>Provide the name and the email address or phone number registered to your CB Nest account. Include your estate, if applicable.</p></div>
            <div><span>02</span><p><strong>Identity verification</strong>We may contact you to verify that you own or are authorised to request deletion of the account.</p></div>
            <div><span>03</span><p><strong>Review and processing</strong>After verification, we will process the request and let you know if any information must be retained by law or for legitimate security, financial or dispute-resolution purposes.</p></div>
          </div>
        </section>

        <aside className="delete-info-card">
          <div className="delete-info-icon" aria-hidden="true">✓</div>
          <h2>What happens to your data?</h2>
          <p>When a verified request is approved, CB Nest will delete or de-identify personal information associated with the account where it is no longer required for a permitted purpose.</p>
          <h3>Information that may be deleted</h3>
          <ul><li>Account profile and contact details</li><li>Resident and household profile information</li><li>Other personal information no longer needed to provide the service</li></ul>
          <h3>Information that may be retained</h3>
          <p>Some records may need to be retained for legal, tax, accounting, payment reconciliation, estate security, fraud prevention or dispute-resolution purposes. Where retention is required, we will limit access and retain the information only as permitted or required by law.</p>
          <div className="delete-retention-note">Submitting a request does not automatically delete an account. We may need to verify your identity and complete any legally required checks first.</div>
        </aside>
      </div>

      <section className="container delete-app-note">
        <h2>Can I request deletion in the app?</h2>
        <p>If the account-deletion option is available in your CB Nest app, you can use it there. You can also submit your request through this webpage at any time.</p>
        <p>For more information about how CB Nest handles personal information, read our <a href="/privacy-policy">Privacy Policy</a>.</p>
      </section>

      <footer className="site-footer policy-footer">
        <div className="container footer-inner">
          <a href="/" className="logo" aria-label="CB Nest home"><img src="/IMG_9873.png" alt="CB Nest Ltd" /></a>
          <div className="policy-footer-brand"><strong>CB Nest</strong><span>Building Smarter and Safer Communities, One Step at a Time.</span></div>
          <div className="policy-footer-links"><a href="/">Home</a><a href="/terms-of-service">Terms of Service</a><a href="/privacy-policy">Privacy Policy</a><a href="/delete-account" aria-current="page">Delete Account</a><a href="mailto:info@cbnestltd.com">Contact</a></div>
          <a className="footer-email" href="mailto:info@cbnestltd.com">info@cbnestltd.com</a>
          <p className="copy">© {new Date().getFullYear()} CB Nest Ltd. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
