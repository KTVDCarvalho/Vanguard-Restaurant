import React from 'react';

// LegalPage contains the privacy, cookie, and legal notices for the restaurant site.
export function LegalPage() {
  return (
    <section className="page-section legal-page">
      <div className="section-header">
        <span className="eyebrow">Legal Information</span>
        <h2>Privacy Policy, Cookie Policy, and Legal Notice</h2>
      </div>

      <article className="legal-card">
        <h3>Privacy Policy</h3>
        <p>
          We collect only the data required to process your reservation and send confirmations.
          Personal information is not shared with third parties without consent.
        </p>
      </article>

      <article className="legal-card">
        <h3>Cookie Policy</h3>
        <p>
          We use cookies to store browsing preferences and improve the user experience,
          including the consent banner and the reservation form.
        </p>
      </article>

      <article className="legal-card">
        <h3>Legal Notice</h3>
        <p>
          The images and descriptions on this website are illustrative and are part of the restaurant's visual identity.
          We reserve the right to change the menu, prices, and hours when necessary.
        </p>
      </article>
    </section>
  );
}
