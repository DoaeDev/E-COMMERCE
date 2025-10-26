import React from 'react';
import './Footer.css'; // Link to custom CSS file

const Footer = () => {
  return (
    <footer className="footer">
      <section className="footer-top">
        <div className="social-media">
          
         
        </div>
      </section>

      <section className="footer-main">
        <div className="footer-content">
          <div className="footer-column">
            <h6 className="footer-title">Company name</h6>
            <p>
            Notre culture d’entreprise et de communication privilégie le travail d’équipe, encourage et exige un certain enthousiasme pour le produit et l’identification avec l’entreprise. Un comportement basé sur le partenariat et la loyauté sur le lieu de travail est extrêmement important.
            </p>
          </div>

          <div className="footer-column">
           
          </div>

          <div className="footer-column">
          
          </div>

          <div className="footer-column">
            <h6 className="footer-title">Contact</h6>
            <p>105 Bv Sefrou Hay Moulay Abdellah Ain Chok Casablanca </p>
            <p>soninidam@gmail.com</p>
            <p>06 61 14 55 64</p>
            
          </div>
        </div>
      </section>

      <div className="footer-bottom">
        <p>© 2021 Copyright: <a href="https://sonipac.com/" className="footer-link">sonipac.com/</a></p>
      </div>
    </footer>
  );
};

export default Footer;
