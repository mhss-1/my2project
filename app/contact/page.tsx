"use client";

import { useState } from "react";
import "./contact.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contactez-Nous</h1>
        <p>Nous serons ravis de vous entendre !</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Nos Coordonnées</h2>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <div>
              <h4>Adresse</h4>
              <p>123 Rue de la Gastronomie<br />75001 Paris, France</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">📞</span>
            <div>
              <h4>Téléphone</h4>
              <p>+33 1 23 45 67 89</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">✉️</span>
            <div>
              <h4>Email</h4>
              <p>contact@my2project.fr</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">🕐</span>
            <div>
              <h4>Horaires</h4>
              <p>Lun - Ven: 11h30 - 22h00<br />Sam - Dim: 11h00 - 23h00</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <h2>Envoyez un Message</h2>
          {submitted && (
            <div className="success-message">
              ✅ Message envoyé avec succès ! Nous vous répondrons bientôt.
            </div>
          )}
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Votre nom"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="votre@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Sujet</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Choisir un sujet</option>
                <option value="reservation">Réservation</option>
                <option value="question">Question</option>
                <option value="feedback">Avis</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Votre message..."
              />
            </div>

            <button type="submit" className="submit-btn">
              Envoyer le Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
