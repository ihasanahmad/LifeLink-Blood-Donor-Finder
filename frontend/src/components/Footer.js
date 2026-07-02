import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <i className="fas fa-tint"></i> LifeLink
        <p>Connecting donors with those in need.</p>
      </div>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/donors">Find Donors</Link>
        <Link to="/emergency">Emergency</Link>
        <Link to="/register">Become a Donor</Link>
      </div>
      <div className="footer-copy">
        <p>&copy; 2024 LifeLink. Blood Donor Finder Platform.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
