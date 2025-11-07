import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const footerLinks = [
    'Meta',
    'About',
    'Blog',
    'Jobs',
    'API',
    'Privacy',
    'Terms',
    'Locations',
    'Instagram Lite',
    'Threads',
    'Contact Uploading & Non-Users',
    'Meta Verified',
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__links}>
        {footerLinks.map((link) => (
          <Link key={link} to="#" className={styles.footer__link}>
            {link}
          </Link>
        ))}
      </div>
      <div className={styles.footer__bottom}>
        <select className={styles.footer__language} aria-label="Choose language">
          <option value="en">English</option>
          <option value="vi">Tiếng Việt</option>
        </select>
        <span className={styles.footer__copyright}>© 2023 Instagram from Meta</span>
      </div>
    </footer>
  );
};

export default Footer;
