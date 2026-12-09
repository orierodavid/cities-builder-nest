import type { Metadata } from "next";
import "@/components/landing-page.css";
import "./privacy-policy.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CB Nest collects, uses, stores and shares personal information.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

const sections = [
  { id: "who-we-are", title: "Who we are", body: <>CB Nest is operated by <strong>CB Nest Ltd</strong> (RC 9981950), Seriki Aro Street, Ikeja, Lagos, Nigeria. In this Policy, “CB Nest”, “we”, “us” and “our” refer to CB Nest Ltd.</> },
  { id: "information-we-collect", title: "Information we collect", body: <>Depending on the features you use, we may collect account details such as your name, email address, phone number and account role; resident and estate details such as estate, apartment or suite, house number, street address, local government area, state and household membership; visitor names, invitation details and access records; wallet balances, payment amounts, transaction references and payment status; device, app, diagnostic, security and notification information; and communications or support requests you send us. If you choose to use contact selection or camera-based features, the app may request access to your phone contacts or camera for that feature.</> },
  { id: "how-we-use-information", title: "How we use information", body: <>We use information to create and secure accounts; verify identity and apply role-based permissions; manage resident, household and estate records; create visitor invitations and support estate access verification; display wallet and transaction information and facilitate supported payments; send service, visitor, security and transaction notifications; provide support; prevent fraud and misuse; maintain and improve CB Nest; and comply with legal obligations or resolve disputes.</> },
  { id: "legal-basis", title: "Legal basis for processing", body: <>Where applicable, we process personal information on grounds permitted by law, including providing the service you request or performing our contract with you, complying with legal obligations, pursuing legitimate interests such as account and estate security, and your consent where consent is required. You can withdraw consent for consent-based processing, without affecting processing already carried out lawfully.</> },
  { id: "sharing", title: "How we share information", body: <>We do not sell personal information. We may share relevant information with authorised estate administrators and security personnel for estate operations and access verification; payment providers such as Paystack and Squad to process and reconcile transactions; technology providers that support hosting, authentication, databases, notifications, security and diagnostics; advertising partners where advertising features are used; and regulators, law-enforcement bodies or other parties where disclosure is required or permitted by law or necessary to protect rights and safety. We limit sharing to what is reasonably necessary for the relevant purpose. Providers may process information in other countries, with safeguards required by applicable law.</> },
  { id: "payments", title: "Payments", body: <>CB Nest may facilitate wallet top-ups, service-charge payments, electricity payments and other supported transactions. Payment providers process payment credentials under their own privacy policies. CB Nest may receive transaction references, amounts, payer or account references and payment status to provide the service and maintain records. We do not intend to store full payment card credentials.</> },
  { id: "permissions", title: "Contacts, camera and notifications", body: <>If you choose to use contact selection, CB Nest may request permission to access contacts so you can select a visitor contact. Camera permission may be requested for supported scanning or verification features. Notifications may use a device token to deliver relevant service messages. You can manage these permissions through your device settings. Denying an optional permission may limit the related feature but should not affect unrelated app functions.</> },
  { id: "retention", title: "How long we keep information", body: <>We retain personal information for as long as reasonably necessary to provide CB Nest, maintain account and estate security, keep transaction and access records, resolve disputes and meet legal, tax or accounting requirements. Retention periods depend on the type of information and the purpose. When information is no longer required, we take reasonable steps to delete or de-identify it, subject to lawful retention requirements and backup cycles.</> },
  { id: "security", title: "Keeping information secure", body: <>We use technical and organisational measures designed to protect information against unauthorised access, loss, alteration or disclosure. These may include authentication, role-based access controls, secure transmission and monitoring. No online service can guarantee absolute security. Keep your credentials confidential and contact us promptly if you suspect unauthorised access.</> },
  { id: "your-rights", title: "Your privacy rights", body: <>Subject to applicable law, you may request access to your personal information, correction of inaccurate information, deletion, restriction or objection to certain processing, data portability, or withdrawal of consent where consent is the basis. You may also complain to the Nigeria Data Protection Commission. We may need to verify your identity and may retain information where the law requires or permits it.</> },
  { id: "account-deletion", title: "Account deletion", body: <>You may request deletion through the account-deletion facility in CB Nest, where available, or use our dedicated <a href="/delete-account">account and data deletion request page</a>. You may also email <a href="mailto:info@cbnestltd.com">info@cbnestltd.com</a>. We will process valid requests in accordance with applicable law. Certain transaction, security, access or legal records may be retained for the period required or permitted by law.</> },
  { id: "children", title: "Children’s privacy", body: <>CB Nest is intended for residents and authorised estate personnel and is not directed to children. We do not knowingly seek to collect personal information directly from children. If you believe a child has provided information inappropriately, please contact us.</> },
  { id: "changes", title: "Changes to this Policy", body: <>We may update this Policy as our services or legal requirements change. The updated version will be published on this page with a revised “Last updated” date. Where required, we will provide additional notice or obtain consent.</> },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="cb-landing cb-policy-page">
      <header className="site-header policy-site-header">
        <div className="container header-inner">
          <a href="/" className="logo" aria-label="CB Nest home"><img src="/IMG_9873.png" alt="CB Nest Ltd" /></a>
          <nav className="main-nav policy-nav" aria-label="Main navigation">
            <ul>
              <li><a href="/#home">Home</a></li><li><a href="/#about">About</a></li><li><a href="/#features">Features</a></li><li><a href="/#mobile-apps">Mobile Apps</a></li><li><a href="/#roles">For Your Estate</a></li><li><a href="/#how">How It Works</a></li><li><a href="/#contact">Contact</a></li>
            </ul>
          </nav>
          <a className="policy-header-cta" href="mailto:info@cbnestltd.com">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="policy-hero">
        <div className="container policy-hero-inner">
          <p className="policy-eyebrow">CB NEST · TRUST &amp; TRANSPARENCY</p>
          <h1>Privacy <span>Policy</span></h1>
          <p className="policy-hero-copy">Your information matters. Learn how CB Nest handles personal information across our estate and community management services.</p>
          <div className="policy-meta"><span><i aria-hidden="true" /> Effective 9 December 2026</span><span>Last updated: 9 December 2026</span></div>
        </div>
        <div className="policy-hero-mark" aria-hidden="true">CB</div>
      </section>

      <div className="container policy-layout">
        <aside className="policy-sidebar">
          <div className="policy-sidebar-card">
            <span className="policy-sidebar-kicker">ON THIS PAGE</span>
            <nav aria-label="Privacy policy sections">
              <a href="#overview">Overview</a>
              {sections.map((section, index) => <a href={"#" + section.id} key={section.id}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>)}
              <a href="#contact-us"><span>14</span>Contact us</a>
            </nav>
            <div className="policy-sidebar-help"><span>Have a question?</span><a href="mailto:info@cbnestltd.com">Talk to our team ↗</a></div>
          </div>
        </aside>

        <article className="policy-document">
          <section className="policy-overview" id="overview">
            <span className="policy-section-kicker">YOUR PRIVACY, OUR RESPONSIBILITY</span>
            <h2>Clear information. Responsible handling.</h2>
            <p>This Privacy Policy explains how CB Nest collects, uses, stores and shares personal information when you use the CB Nest mobile application and related estate-management services. Where the law requires consent, we will request it separately.</p>
            <div className="policy-summary"><span className="policy-summary-icon" aria-hidden="true">✓</span><p><strong>At a glance</strong> CB Nest helps residents and authorised estate personnel manage resident profiles, household details, visitor access, notifications, wallets and estate-related payments. We do not sell personal information.</p></div>
          </section>

          {sections.map((section, index) => (
            <section className="policy-section" id={section.id} key={section.id}>
              <div className="policy-section-number">{String(index + 1).padStart(2, "0")}</div>
              <div><h2>{section.title}</h2><p>{section.body}</p></div>
            </section>
          ))}

          <section className="policy-contact-card" id="contact-us">
            <div className="policy-contact-top"><span className="policy-section-kicker">WE’RE HERE TO HELP</span><span className="policy-contact-icon" aria-hidden="true">↗</span></div>
            <h2>Questions about your privacy?</h2>
            <p>For privacy questions, requests or concerns, contact CB Nest Ltd using the details below.</p>
            <div className="policy-contact-details">
              <div><span>COMPANY</span><strong>CB Nest Ltd</strong><small>RC 9981950</small></div>
              <div><span>ADDRESS</span><strong>Seriki Aro Street</strong><small>Ikeja, Lagos, Nigeria</small></div>
              <div><span>EMAIL</span><a href="mailto:info@cbnestltd.com">info@cbnestltd.com</a><small>We welcome your enquiries</small></div>
            </div>
          </section>
          <p className="policy-disclaimer">This Policy is intended to describe CB Nest’s known service features and data practices. It is not a substitute for advice on your particular legal obligations. Please contact us if you have questions or wish to exercise a privacy right.</p>
        </article>
      </div>

      <footer className="site-footer policy-footer">
        <div className="container footer-inner">
          <a href="/" className="logo" aria-label="CB Nest home"><img src="/IMG_9873.png" alt="CB Nest Ltd" /></a>
          <div className="policy-footer-brand"><strong>CB Nest</strong><span>Building Smarter and Safer Communities, One Step at a Time.</span></div>
          <div className="policy-footer-links"><a href="/">Home</a><a href="/terms-of-service">Terms of Service</a><a href="/privacy-policy" aria-current="page">Privacy Policy</a><a href="/delete-account">Delete Account</a><a href="mailto:info@cbnestltd.com">Contact</a></div>
          <a className="footer-email" href="mailto:info@cbnestltd.com">info@cbnestltd.com</a>
          <p className="copy">© {new Date().getFullYear()} CB Nest Ltd. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
