import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setSent(true);
      setTimeout(() => setSent(false), 5000); // Hide surprise after 5 sec
    }
  };

  return (
    <section className="contact-section">
      <video className="contact-video" autoPlay muted loop>
        <source src="/doae1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="contact-content">
        <h1 className="contact-title">Contact <span>Us</span></h1>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Votre nom"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Votre message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className={`contact-button ${sent ? 'sent' : ''}`}
          >
            {sent ? '✔ Message envoyé !' : 'Envoyer'}
          </button>
        </form>

        {/* 🎉 Surprise */}
        {sent && <div className="surprise">🎈 Merci pour votre message ! 🎉</div>}
      </div>
    </section>
  );
};

export default Contact;
