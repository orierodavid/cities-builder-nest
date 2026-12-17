"use client";
import { useState } from "react";
import "./landing-page.css";

const roles = [
  { title: "Residents", description: "Access services, make payments and manage your account.", icon: "⌂", image: "https://residifi.com/images/nigerian-family-gate.png", alt: "Residents at their gated community" },
  { title: "Security", description: "Verify visitors and keep your estate safe.", icon: "◇", image: "https://domesticstaff.ai/_next/image?q=75&url=%2F1750073507422-mcd4k57q.webp&w=3840", alt: "Professional estate security officer" },
  { title: "Facility Managers", description: "Manage estate operations, residents, maintenance and payments.", icon: "⚙" },
  { title: "Super Admins", description: "Oversee the CB Nest platform, estates and users.", icon: "♛" },
];
const features = [
  ["Visitor Management", "Residents generate secure access codes. Security verifies them at the gate in seconds.", "⌑"],
  ["Service Charges & Payments", "Clear invoices, easy payments and a full payment history for every resident.", "₦"],
  ["Maintenance Requests", "Report issues, track progress and keep your estate in great shape.", "⚒"],
  ["Events & Guests", "Plan events, send invitations, check guests in and review attendance.", "▦"],
  ["Estate Announcements", "Keep the whole community informed with timely updates and notices.", "▤"],
  ["Analytics & Reports", "Get insight into payments, visitors, requests and estate performance.", "⌁"],
];
const steps = [
  ["Set Up Your Estate", "Configure your estate and add members."],
  ["Access Your Services", "Enjoy tailored services on the go."],
  ["Stay Connected", "Manage visitors, events and payments."],
  ["Monitor & Grow", "Track activities and improve management."],
];
function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    home: "M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6",
    shield: "M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    bolt: "m13 2-9 12h7l-1 8 9-12h-7z",
    users: "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 20c0-4 2-6 6-6s6 2 6 6M17 9a2.5 2.5 0 1 0 0-5M16 14c3 0 5 2 5 6",
    chart: "M3 20V12h4v8M10 20V7h4v13M17 20V3h4v17",
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] || paths.home} /></svg>;
}
export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <main className="cb-landing">
    <header className={"site-header" + (menuOpen ? " menu-open" : "")}>
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="CB Nest home" onClick={closeMenu}><img src="/IMG_9873.png" alt="CB Nest Ltd — Building Your Future" /></a>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mainNav" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
        <nav className="main-nav" id="mainNav" aria-label="Main navigation"><ul>
          <li><a href="#home" onClick={closeMenu}>Home</a></li><li><a href="#about" onClick={closeMenu}>About</a></li><li><a href="#features" onClick={closeMenu}>Features</a></li><li><a href="#mobile-apps" onClick={closeMenu}>Mobile Apps</a></li>
          <li className="has-sub"><a href="#roles" onClick={closeMenu}>For Your Estate <span className="caret">⌄</span></a><ul className="sub">{roles.map(role => <li key={role.title}><a href="#roles" onClick={closeMenu}>{role.title}</a></li>)}</ul></li>
          <li><a href="#how" onClick={closeMenu}>How It Works</a></li><li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul></nav>
      </div>
    </header>
    <section className="hero" id="home"><div className="hero-bg" aria-hidden="true" /><div className="container hero-inner"><div className="hero-copy">
      <p className="eyebrow">Building Smarter and Safer Communities, One Step at a Time</p><h1>CB Nest — One Platform.<br />A <span className="gold">Better Living</span> Experience.</h1>
      <p className="lead">One connected platform for residents, security teams, facility managers and Super Admins—with the right tools for every part of estate living and operations.</p>
      <div className="hero-actions"><a className="btn-solid" href="#how">Discover How It Works ↗</a></div>
      <ul className="hero-badges"><li><Icon name="shield" /><span>Secure<br />&amp; Reliable</span></li><li><Icon name="bolt" /><span>Simple<br />&amp; Efficient</span></li><li><Icon name="users" /><span>A Connected<br />Community</span></li></ul>
    </div></div><div className="swoosh swoosh-left" /><div className="swoosh swoosh-right" /></section>
    <section className="roles" id="roles"><div className="container roles-grid"><div className="roles-intro" id="about"><p className="eyebrow dark">Built for Everyone</p><h2>A Seamless Experience for Every Role</h2><p>CB Nest offers tailored experiences for all members of your estate community.</p><span className="underline" /></div>
      <div className="role-cards">{roles.map(role => <article className="role-card" key={role.title}><div className="role-text"><span className="role-icon">{role.icon}</span><h3>{role.title}</h3><p>{role.description}</p><span className="go">↗</span></div>{role.image && <img src={role.image} alt={role.alt} loading="lazy" />}</article>)}</div>
    </div></section>
    <section className="mobile-apps" id="mobile-apps">
      <div className="container">
        <div className="mobile-apps-heading">
          <p className="eyebrow dark center">CB Nest on Mobile</p>
          <h2>Your Estate, Right in Your Pocket</h2>
          <p>Purpose-built apps give residents and security teams clear, role-specific tools. Residents also create and manage their own events inside the resident app—there is no separate event-organiser app.</p>
        </div>
        <div className="mobile-app-grid">
          <article className="mobile-app-card">
            <div className="mobile-app-visual resident-visual">
              <div className="reference-crop resident-reference" role="img" aria-label="Resident app screens: resident home, generate visitor code and service charges">
                <img src="/CB%20Nest_%20Smarter%20Estate%20Living.png" alt="" loading="lazy" />
              </div>
            </div>
            <div className="mobile-app-copy"><span className="app-kicker">Mobile app</span><h3>For Residents</h3><p>Manage visitors, service charges, payments, maintenance requests and estate updates from the resident app.</p><ul><li>Visitor access codes</li><li>Service charges and payment history</li><li>Maintenance and estate announcements</li><li>Create events and manage invitations</li></ul></div>
          </article>
          <article className="mobile-app-card">
            <div className="mobile-app-visual security-visual">
              <div className="reference-crop security-reference" role="img" aria-label="Security app screens: security home, QR visitor verification and visitor details">
                <img src="/CB%20Nest_%20Smarter%20Estate%20Living.png" alt="" loading="lazy" />
              </div>
            </div>
            <div className="mobile-app-copy"><span className="app-kicker">Mobile app</span><h3>For Security</h3><p>Verify visitor QR codes, review visitor details and manage entry decisions through a dedicated security workflow.</p><ul><li>QR code scanning</li><li>Visitor details and verification</li><li>Approve or deny entry</li><li>Visitor entry and exit records</li></ul></div>
          </article>
        </div>
        <div className="app-download-panel">
          <div><span className="app-kicker">Now available on Google Play</span><h3>Get the CB Nest mobile app</h3><p>Download CB Nest on Google Play. Apple App Store availability will be announced when the app is published.</p></div>
          <div className="store-badges" aria-label="Mobile app stores — coming soon">
            <a className="store-badge" href="https://play.google.com/store/apps/details?id=com.citiesbuilder.nest" target="_blank" rel="noopener noreferrer" aria-label="Download CB Nest on Google Play"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 3.8c-.5.5-.8 1.2-.8 2.2v20c0 1 .3 1.7.8 2.2L17 16 5 3.8Z" fill="#34A853"/><path d="m5 3.8 15.1 8.7-3.1 3.5L5 3.8Z" fill="#4285F4"/><path d="m5 28.2 12-12.2 3.1 3.5L5 28.2Z" fill="#EA4335"/><path d="m17 16 3.1-3.5 6.2 3.6c1.2.7 1.2 1.2 0 1.9l-6.2 3.5L17 16Z" fill="#FBBC04"/></svg><span><small>GET IT ON</small><strong>Google Play</strong><em>Download now</em></span></a>
            <div className="store-badge" aria-label="Apple App Store — coming soon"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M22.7 17.1c0-3 2.4-4.4 2.5-4.5-1.4-2-3.6-2.3-4.4-2.3-1.9-.2-3.7 1.1-4.7 1.1s-2.5-1.1-4.1-1.1c-2.1 0-4 1.2-5.1 3.1-2.2 3.8-.6 9.4 1.5 12.4 1 1.5 2.2 3.1 3.8 3 1.5-.1 2.1-1 4-1s2.5 1 4.1 1c1.7 0 2.7-1.5 3.7-3 1.2-1.7 1.7-3.4 1.7-3.5-.1 0-3-.1-3-5.2ZM19.6 8.3c.8-1 1.4-2.4 1.2-3.8-1.2.1-2.7.9-3.6 1.9-.8.9-1.5 2.3-1.3 3.7 1.4.1 2.8-.7 3.7-1.8Z"/></svg><span><small>DOWNLOAD ON THE</small><strong>App Store</strong><em>Coming soon</em></span></div>
          </div>
        </div>
      </div>
    </section>
    <section className="how" id="how"><div className="container how-grid"><div className="how-intro"><p className="eyebrow">How It Works</p><h2>Simple. Secure. Effective.</h2><p>Get started in just a few steps and enjoy smarter estate management.</p><a href="#features" className="btn-outline">Discover More ↗</a></div>
      <ol className="steps">{steps.map(([title, description], i) => <li className="step" key={title}><span className="num">{i + 1}</span><Icon name={["home", "users", "shield", "chart"][i]} /><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div></section>
    <section className="features" id="features"><div className="container"><header className="section-head"><p className="eyebrow dark center">Powerful Features</p><h2>Everything You Need for Modern Estate Management</h2></header>
      <div className="feature-grid">{features.map(([title, description, icon]) => <article className="feature" key={title}><span className="f-icon">{icon}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
    </div></section>
    <section className="cta" id="contact"><div className="container cta-inner"><div><h2>Ready to build a better-connected estate?</h2><p>Talk to us and see how CB Nest can work for your community.</p></div><a className="btn-solid" href="mailto:info@cbnestltd.com">Get in Touch ↗</a></div></section>
    <footer className="site-footer"><div className="container footer-inner"><a href="/" className="logo"><img src="/IMG_9873.png" alt="CB Nest Ltd — Building Your Future" /></a><p className="tagline">Building Smarter and Safer Communities, One Step at a Time.</p><nav className="footer-links" aria-label="Footer navigation"><a href="/">Home</a><a href="/terms-of-service">Terms of Service</a><a href="/privacy-policy">Privacy Policy</a><a href="/delete-account">Delete Account</a><a href="mailto:info@cbnestltd.com">Contact</a></nav><a className="footer-email" href="mailto:info@cbnestltd.com">info@cbnestltd.com</a><p className="copy">© {new Date().getFullYear()} CB Nest. All rights reserved.</p></div></footer>
  </main>;
}
