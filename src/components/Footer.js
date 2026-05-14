import React from 'react';

// Footer component with site navigation, social links and author credit.
export function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div>
          <h3>Vanguard Restaurant</h3>
          <p>A modern dining experience with creative dishes and elegant service.</p>
        </div>
        <div>
          <h4>Useful Links</h4>
          <button type="button" className="footer-link" onClick={() => onNavigate('home')}>
            Home
          </button>
          <button type="button" className="footer-link" onClick={() => onNavigate('reservations')}>
            Reservations
          </button>
          <button type="button" className="footer-link" onClick={() => onNavigate('legal')}>
            Legal Info
          </button>
        </div>
        <div>
          <h4>Social Media</h4>
          <a href="https://github.com/KTVDCarvalho" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>
      <small>© 2026 Kiniame Tarquinio Vieira Dias de Carvalho. All rights reserved.</small>
    </footer>
  );
}
