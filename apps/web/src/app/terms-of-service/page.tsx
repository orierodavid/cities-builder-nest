import type { Metadata } from "next";
import "@/components/landing-page.css";
import "../privacy-policy/privacy-policy.css";
import "./terms-of-service.css";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing access to and use of CB Nest estate and community management services.",
  alternates: { canonical: "/terms-of-service" },
  robots: { index: true, follow: true },
};

const sections = [
  { id: "acceptance", title: "Acceptance of these Terms", body: <>These Terms of Service (“Terms”) govern your access to and use of the CB Nest mobile application, website and related services (together, the “Services”), operated by <strong>CB Nest Ltd</strong> (RC 9981950), Seriki Aro Street, Ikeja, Lagos, Nigeria (“CB Nest”, “we”, “us” or “our”). By creating an account, accessing or using the Services, or selecting “I Agree” when presented with these Terms, you confirm that you have read and agree to them. If you do not agree, do not use the Services. Additional terms may apply to specific features or services.</> },
  { id: "service", title: "What CB Nest provides", body: <>CB Nest provides digital tools that help participating residential estates and communities manage resident information, household records, visitor invitations and access workflows, estate communications, service-charge information, wallet and transaction records, and supported payments such as electricity payments. Features may vary by estate, user role, location and app version. We may add, change, suspend or discontinue a feature, subject to applicable law.</> },
  { id: "relationship", title: "CB Nest and your estate", body: <>CB Nest supplies technology tools; it does not own, operate or manage your estate unless we expressly state otherwise in a separate written agreement. Your estate, its management, landlord, residents’ association or other authorised representatives remain responsible for estate rules, service-charge decisions, resident approvals, property matters, security instructions and the accuracy of estate information they provide. Your use of CB Nest does not replace or override your tenancy agreement, estate rules, house rules or other agreements with your estate.</> },
  { id: "eligibility", title: "Accounts and eligibility", body: <>You must provide information that is accurate, complete and current when registering and keep it updated. You must use an email address or phone number that you control, and you must not impersonate another person or create an account using another person’s details without authority. Account access and available features may depend on verification and approval by the relevant estate. You are responsible for keeping your sign-in credentials and device secure and for activity carried out through your account. Notify us promptly if you suspect unauthorised access.</> },
  { id: "resident-records", title: "Resident, household and estate information", body: <>You are responsible for the accuracy of resident, apartment, household and contact information you submit. You must have permission to provide personal information about another person, including a household member or visitor, and should tell them where appropriate how the information will be used. Estate administrators may review and manage records within the permissions assigned to their role. CB Nest may correct, restrict or remove information where reasonably necessary to protect the Services, comply with law or respond to an authorised estate request.</> },
  { id: "visitors", title: "Visitor invitations and estate access", body: <>Visitor invitations and digital passes are tools to support an estate’s access process. Creating or sharing an invitation does not guarantee entry. Entry remains subject to the estate’s rules, identity checks, security procedures, the validity of the invitation and the decision of authorised estate personnel. Do not create invitations for unlawful purposes, misrepresent a visitor’s identity or share a pass in a way that could compromise security. You are responsible for checking the visitor details before submitting an invitation.</> },
  { id: "payments", title: "Wallets, top-ups and payments", body: <>Where enabled, CB Nest may display a wallet balance or transaction history and facilitate supported top-ups and payments, including estate service charges and electricity purchases. The wallet display is an in-app record of the balance or transaction information made available to CB Nest; it should not be understood as a bank account or a deposit account. CB Nest is not a bank and does not provide loans, credit, banking or money-transfer services. Payment processing is handled by the relevant third-party payment provider, such as Squad or Paystack, and may be subject to that provider’s terms and availability.</> },
  { id: "payment-responsibilities", title: "Payment responsibilities and disputes", body: <>You must check the recipient, estate, amount and transaction details before confirming a payment. Service charges and other estate amounts are determined by the relevant estate or authorised administrator, not by CB Nest. Payment confirmation, settlement times, reversals, refunds and failed transactions may depend on the payment provider, utility provider, estate and applicable law. If a payment is missing, duplicated, incorrect or disputed, contact CB Nest support with the transaction reference and also contact the relevant provider or estate where appropriate. We will reasonably assist with tracing information available to us, but cannot guarantee a reversal or refund where the decision rests with a provider, utility company or estate. Do not share your card PIN, password, one-time passcode or full payment credentials with anyone claiming to be CB Nest support.</> },
  { id: "third-party", title: "Third-party services", body: <>Some features rely on third parties, including payment processors, utility providers, hosting and infrastructure providers, app stores, device services and communication providers. Their services may have separate terms, privacy notices, fees, availability limits and support processes. CB Nest is not responsible for third-party systems outside our reasonable control. Your use of those services may require you to accept their terms directly.</> },
  { id: "acceptable-use", title: "Acceptable use", body: <>You must use the Services lawfully and respectfully. You must not: (a) use the Services to commit fraud, harassment, threats, unlawful surveillance or any other unlawful act; (b) submit false, misleading or unauthorised information; (c) misuse visitor, resident, wallet or payment features; (d) attempt to access another person’s account or information without permission; (e) interfere with, probe, disrupt or compromise the Services or their security; (f) upload malware or harmful material; (g) reverse engineer or copy the Services except where applicable law permits; or (h) use the Services in a way that endangers residents, visitors, estate personnel or property.</> },
  { id: "availability", title: "Availability and changes", body: <>We aim to keep the Services available and reliable, but uninterrupted access is not guaranteed. Access may be affected by maintenance, connectivity, power, device compatibility, third-party outages, security incidents or events beyond our reasonable control. We may release updates, change technical requirements or temporarily restrict a feature to maintain or improve security and operation. You are responsible for maintaining a compatible device and a suitable internet connection.</> },
  { id: "suspension", title: "Suspension and termination", body: <>We or the relevant estate may restrict, suspend or terminate access where reasonably necessary, including where an account appears compromised, information is materially inaccurate, these Terms or estate rules are breached, a security risk arises, a payment or legal issue requires review, or we are required to do so by law. Where reasonably practicable, we will provide notice and an opportunity to resolve the issue. You may stop using the Services at any time and request account deletion through our <a href="/delete-account">account deletion page</a>. Closing an account does not automatically cancel outstanding obligations or require deletion of records that must be retained by law.</> },
  { id: "privacy", title: "Privacy and personal information", body: <>Our <a href="/privacy-policy">Privacy Policy</a> explains how we collect, use, store and share personal information and how you may exercise applicable privacy rights. By using the Services, you acknowledge that your information will be handled as described in that Policy. Please read it together with these Terms.</> },
  { id: "intellectual-property", title: "Intellectual property", body: <>The Services, including their software, design, branding, logos, text and other materials, are owned by or licensed to CB Nest and are protected by applicable intellectual-property laws. We grant you a limited, personal, non-exclusive, non-transferable and revocable right to use the Services for their intended purpose while you comply with these Terms. You may not use CB Nest branding or reproduce or commercially exploit our materials without our prior written permission, except as permitted by law.</> },
  { id: "disclaimers", title: "Disclaimers", body: <>The Services are provided to support estate administration and resident workflows. To the extent permitted by law, we do not warrant that the Services will be uninterrupted, error-free or suitable for every purpose, and we do not guarantee the conduct of residents, visitors, estate administrators, security personnel, payment providers or utility providers. CB Nest does not provide legal, financial, banking, investment, insurance or property-management advice through the Services. Nothing in these Terms excludes a consumer right or other protection that cannot lawfully be excluded.</> },
  { id: "liability", title: "Limitation of liability", body: <>To the extent permitted by applicable law, CB Nest will not be liable for indirect, incidental, special or consequential loss, loss of profits, loss of data, or loss arising from events outside our reasonable control or from third-party services. Nothing in these Terms limits liability for fraud, wilful misconduct, death or personal injury caused by negligence, or any other liability that cannot lawfully be limited. Where liability may lawfully be limited, it is limited to the direct loss reasonably foreseeable from our breach of these Terms.</> },
  { id: "changes-terms", title: "Changes to these Terms", body: <>We may update these Terms to reflect changes to the Services, operational requirements or applicable law. We will publish the updated Terms on this page and revise the “Last updated” date. Where required, we will give additional notice and ask you to accept the new version before continuing to use relevant features. The version and acceptance date may be recorded when you accept Terms within the app.</> },
  { id: "law", title: "Governing law and disputes", body: <>These Terms are governed by the laws of the Federal Republic of Nigeria. If you have a concern, please contact us first so we can try to resolve it informally. If it cannot be resolved, the dispute may be referred to a court of competent jurisdiction in Nigeria, subject to any mandatory rights or dispute-resolution process under applicable law.</> },
];

export default function TermsOfServicePage() {
  return (
    <main className="cb-landing cb-policy-page cb-terms-page">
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
          <p className="policy-eyebrow">CB NEST · SERVICE TERMS</p>
          <h1>Terms of <span>Service</span></h1>
          <p className="policy-hero-copy">The terms that apply when residents and authorised estate personnel use CB Nest to manage community services, visitor access and supported payments.</p>
          <div className="policy-meta"><span><i aria-hidden="true" /> Effective 9 December 2026</span><span>Last updated: 9 December 2026</span></div>
        </div>
        <div className="policy-hero-mark" aria-hidden="true">CB</div>
      </section>

      <div className="container policy-layout">
        <aside className="policy-sidebar">
          <div className="policy-sidebar-card">
            <span className="policy-sidebar-kicker">ON THIS PAGE</span>
            <nav aria-label="Terms of Service sections">
              <a href="#overview">Overview</a>
              {sections.map((section, index) => <a href={"#" + section.id} key={section.id}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>)}
              <a href="#contact-us"><span>{String(sections.length + 1).padStart(2, "0")}</span>Contact us</a>
            </nav>
            <div className="policy-sidebar-help"><span>Need help?</span><a href="mailto:info@cbnestltd.com">Contact our team ↗</a></div>
          </div>
        </aside>

        <article className="policy-document">
          <section className="policy-overview" id="overview">
            <span className="policy-section-kicker">IMPORTANT INFORMATION</span>
            <h2>Using CB Nest responsibly.</h2>
            <p>These Terms explain the rules for using CB Nest. They cover accounts, estate and visitor workflows, payments, acceptable use, service availability and your relationship with CB Nest. Please read them carefully and review the Privacy Policy as well.</p>
            <div className="policy-summary"><span className="policy-summary-icon" aria-hidden="true">✓</span><p><strong>At a glance</strong> CB Nest is an estate and community management platform. It is not a bank, does not set your estate’s service charges, and does not guarantee visitor entry or third-party payment outcomes.</p></div>
          </section>

          {sections.map((section, index) => (
            <section className="policy-section" id={section.id} key={section.id}>
              <div className="policy-section-number">{String(index + 1).padStart(2, "0")}</div>
              <div><h2>{section.title}</h2><p>{section.body}</p></div>
            </section>
          ))}

          <section className="policy-contact-card" id="contact-us">
            <div className="policy-contact-top"><span className="policy-section-kicker">CONTACT CB NEST</span><span className="policy-contact-icon" aria-hidden="true">↗</span></div>
            <h2>Questions about these Terms?</h2>
            <p>Contact CB Nest Ltd for questions, complaints or support relating to the Services.</p>
            <div className="policy-contact-details">
              <div><span>COMPANY</span><strong>CB Nest Ltd</strong><small>RC 9981950</small></div>
              <div><span>ADDRESS</span><strong>Seriki Aro Street</strong><small>Ikeja, Lagos, Nigeria</small></div>
              <div><span>EMAIL</span><a href="mailto:info@cbnestltd.com">info@cbnestltd.com</a><small>We welcome your enquiries</small></div>
            </div>
          </section>
          <p className="policy-disclaimer">These Terms are a general service document and should be reviewed by a qualified Nigerian legal adviser against CB Nest’s actual operations, payment arrangements, estate agreements and consumer obligations before being treated as final legal advice.</p>
        </article>
      </div>

      <footer className="site-footer policy-footer">
        <div className="container footer-inner">
          <a href="/" className="logo" aria-label="CB Nest home"><img src="/IMG_9873.png" alt="CB Nest Ltd" /></a>
          <div className="policy-footer-brand"><strong>CB Nest</strong><span>Building Smarter and Safer Communities, One Step at a Time.</span></div>
          <div className="policy-footer-links"><a href="/">Home</a><a href="/terms-of-service" aria-current="page">Terms of Service</a><a href="/privacy-policy">Privacy Policy</a><a href="/delete-account">Delete Account</a><a href="mailto:info@cbnestltd.com">Contact</a></div>
          <a className="footer-email" href="mailto:info@cbnestltd.com">info@cbnestltd.com</a>
          <p className="copy">© {new Date().getFullYear()} CB Nest Ltd. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
