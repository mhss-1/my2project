"use client";

import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Bienvenue sur My2Project</h1>
        <p className="subtitle">
          Découvrez notre restaurant et savourez des plats délicieux préparés avec passion.
        </p>
        <a href="/menu" className="cta-button">Voir le Menu</a>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="icon">🍽️</div>
          <h3>Cuisine Fraîche</h3>
          <p>Des ingrédients de qualité sélectionnés chaque jour pour vous offrir le meilleur.</p>
        </div>
        <div className="feature-card">
          <div className="icon">👨‍🍳</div>
          <h3>Chefs Expérimentés</h3>
          <p>Une équipe de chefs passionnés qui créent des saveurs uniques.</p>
        </div>
        <div className="feature-card">
          <div className="icon">🏠</div>
          <h3>Ambiance Chaleureuse</h3>
          <p>Un cadre convivial pour profiter de vos repas en famille ou entre amis.</p>
        </div>
      </section>
    </div>
  );
}
