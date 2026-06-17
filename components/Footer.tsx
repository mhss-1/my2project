"use client";

import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🍴 My2Project</h3>
          <p>Un restaurant où la passion de la cuisine rencontre l&apos;art de recevoir.</p>
        </div>

        <div className="footer-section">
          <h4>Liens Rapides</h4>
          <ul>
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/menu">Menu</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>📍 123 Rue de la Gastronomie, Paris</li>
            <li>📞 +33 1 23 45 67 89</li>
            <li>✉️ contact@my2project.fr</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Horaires</h4>
          <ul>
            <li>Lun - Ven: 11h30 - 22h00</li>
            <li>Sam - Dim: 11h00 - 23h00</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 My2Project. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
