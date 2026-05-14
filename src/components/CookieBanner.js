import React, { useEffect, useState } from 'react';

// CookieBanner appears until the visitor accepts it, and saves acceptance
// in localStorage so it does not show again.
export function CookieBanner() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('rv_cookie_accepted');
    setAccepted(stored === 'true');
  }, []);

  function handleAccept() {
    localStorage.setItem('rv_cookie_accepted', 'true');
    setAccepted(true);
  }

  if (accepted) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite">
      <p>
        We use cookies to improve your experience on the site. By continuing,
        you accept our Cookie Policy.
      </p>
      <button type="button" className="button button-primary" onClick={handleAccept}>
        Accept cookies
      </button>
    </div>
  );
}
