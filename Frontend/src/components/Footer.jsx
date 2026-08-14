import React from 'react';

const Footer = () => {
  return (
    <footer className="grid-row footer-minimal" style={{ borderBottom: 'none' }}>
      <div className="col span-2" style={{ display: 'flex', alignItems: 'center' }}>
        <div className="brand" aria-label="Natours Logo">NATOURS</div>
      </div>
      <nav className="col span-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }} aria-label="Footer Navigation">
        <div className="footer-links">
          <a href="#instagram">Instagram</a>
          <a href="#github">GitHub</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#newsletter">Newsletter</a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
