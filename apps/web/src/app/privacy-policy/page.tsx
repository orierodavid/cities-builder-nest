import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CB Nest collects, uses, stores and shares personal information.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. Who we are",
    body: <>CB Nest is operated by CB Nest Ltd (RC 9981950), Seriki Aro Street, Ikeja, Lagos, Nigeria. In this Policy, “CB Nest”, “we”, “us” and “our” refer to CB Nest Ltd.</>,
  },
  {
    title: "2. Information we collect",
    body: <>Depending on the features you use, we may collect: account details such as your name, email address, phone number and account role; resident and estate details such as estate, apartment or suite, house number, street address, local government area, state and household membership; visitor names, invitation details and access records; wallet balances, payment amounts, transaction references and payment status; device, app, diagnostic, security and notification information; and communications or support requests you send us. If you choose to use contact selection or camera-based features, the app may request access to your phone contacts or camera for that feature.</>,
  },
  {
    title: "3. How we use information",
    body: <>We use information to create and secure accounts; verify identity and apply role-based permissions; manage resident, household and estate records; create visitor invitations and support estate access verification; display wallet and transaction information and facilitate supported payments; send service, visitor, security and transaction notifications; provide support; prevent fraud and misuse; maintain and improve CB Nest; and comply with legal obligations or resolve disputes.</>,
  },
  {
    title: "4. Legal basis",
    body: <>Where applicable, we process personal information on grounds permitted by law, including providing the service you request or performing our contract with you, complying with legal obligations, pursuing legitimate interests such as account and estate security, and your consent where consent is required. You can withdraw consent for consent-based processing, without affecting processing already carried out lawfully.</>,
  },
  {
    title: "5. How we share information",
    body: <>We do not sell personal information. We may share relevant information with authorised estate administrators and security personnel for estate operations and access verification; payment providers such as Paystack and Squad to process and reconcile transactions; technology providers that support hosting, authentication, databases, notifications, security and diagnostics; advertising partners where advertising features are used; and regulators, law-enforcement bodies or other parties where disclosure is required or permitted by law or necessary to protect rights and safety. We limit sharing to what is reasonably necessary for the relevant purpose. Providers may process information in other countries, with safeguards required by applicable law.</>,
  },
  {
    title: "6. Payments",
    body: <>CB Nest may facilitate wallet top-ups, service-charge payments, electricity payments and other supported transactions. Payment providers process payment credentials under their own privacy policies. CB Nest may receive transaction references, amounts, payer or account references and payment status to provide the service and maintain records. We do not intend to store full payment card credentials.</>,
  },
  {
    title: "7. Contacts, camera and notifications",
    body: <>If you choose to use contact selection, CB Nest may request permission to access contacts so you can select a visitor contact. Camera permission may be requested for supported scanning or verification features. Notifications may use a device token to deliver relevant service messages. You can manage these permissions through your device settings. Denying an optional permission may limit the related feature but should not affect unrelated app functions.</>,
  },
  {
    title: "8. Retention",
    body: <>We retain personal information for as long as reasonably necessary to provide CB Nest, maintain account and estate security, keep transaction and access records, resolve disputes and meet legal, tax or accounting requirements. Retention periods depend on the type of information and the purpose. When information is no longer required, we take reasonable steps to delete or de-identify it, subject to lawful retention requirements and backup cycles.</>,
  },
  {
    title: "9. Security",
    body: <>We use technical and organisational measures designed to protect information against unauthorised access, loss, alteration or disclosure. These may include authentication, role-based access controls, secure transmission and monitoring. No online service can guarantee absolute security. Keep your credentials confidential and contact us promptly if you suspect unauthorised access.</>,
  },
  {
    title: "10. Your rights",
    body: <>Subject to applicable law, you may request access to your personal information, correction of inaccurate information, deletion, restriction or objection to certain processing, data portability, or withdrawal of consent where consent is the basis. You may also complain to the Nigeria Data Protection Commission. We may need to verify your identity and may retain information where the law requires or permits it.</>,
  },
  {
    title: "11. Account deletion",
    body: <>You may request deletion through the account-deletion facility in CB Nest, where available, or by emailing info@cbnestltd.com. We will process valid requests in accordance with applicable law. Certain transaction, security, access or legal records may be retained for the period required or permitted by law.</>,
  },
  {
    title: "12. Children",
    body: <>CB Nest is intended for residents and authorised estate personnel and is not directed to children. We do not knowingly seek to collect personal information directly from children. If you believe a child has provided information inappropriately, please contact us.</>,
  },
  {
    title: "13. Changes to this Policy",
    body: <>We may update this Policy as our services or legal requirements change. The updated version will be published on this page with a revised “Last updated” date. Where required, we will provide additional notice or obtain consent.</>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 text-[#171717] sm:px-6">
      <article className="mx-auto max-w-4xl rounded-2xl border border-[#e8e1d3] bg-white px-6 py-9 shadow-sm sm:px-12 sm:py-12">
        <header className="mb-9 border-b-2 border-[#d9a93f] pb-7">
          <p className="text-xs font-bold tracking-[0.24em] text-[#98721c]">CB NEST</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">Privacy Policy</h1>
          <p className="mt-3 text-sm text-neutral-500">Effective date: 9 December 2026 · Last updated: 9 December 2026</p>
        </header>
        <p className="mb-5 leading-7 text-neutral-700">
          This Privacy Policy explains how CB Nest collects, uses, stores and shares personal information when you use the CB Nest mobile application and related estate-management services. Where the law requires consent, we will request it separately.
        </p>
        <div className="mb-8 rounded-lg border-l-4 border-[#d9a93f] bg-[#fbf7eb] p-4 leading-7 text-neutral-700">
          <strong>In brief:</strong> CB Nest helps residents and authorised estate personnel manage resident profiles, household details, visitor access, notifications, wallets and estate-related payments.
        </div>
        <div className="space-y-7">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-xl font-semibold">{section.title}</h2>
              <p className="leading-7 text-neutral-700">{section.body}</p>
            </section>
          ))}
        </div>
        <section className="mt-8 rounded-xl bg-[#f7f6f2] p-5">
          <h2 className="mb-2 text-xl font-semibold">14. Contact us</h2>
          <p className="leading-7 text-neutral-700">
            <strong>CB Nest Ltd</strong><br />
            Seriki Aro Street, Ikeja, Lagos, Nigeria<br />
            Email: <a className="font-medium text-[#8a6413] underline" href="mailto:info@cbnestltd.com">info@cbnestltd.com</a><br />
            Website: <a className="font-medium text-[#8a6413] underline" href="https://cbnestltd.com">cbnestltd.com</a><br />
            Company registration number: RC 9981950
          </p>
        </section>
        <p className="mt-8 text-sm leading-6 text-neutral-500">
          This Policy is intended to describe CB Nest’s known service features and data practices. Please contact us if you have questions or wish to exercise a privacy right.
        </p>
      </article>
    </main>
  );
}
