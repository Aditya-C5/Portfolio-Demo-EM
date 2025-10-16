import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container-custom">
        <div className="footer-content">
          <div className="footer-text">
            © {new Date().getFullYear()} Aditya Singh. All rights reserved.
          </div>
          <div className="footer-made">
            Built with <Heart size={16} className="footer-heart" /> and data-driven insights
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;