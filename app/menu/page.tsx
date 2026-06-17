"use client";

import "./menu.css";

const menuItems = [
  {
    category: "Entrées",
    items: [
      { name: "Salade César", desc: "Laitue romaine, croûtons, parmesan, sauce césar maison", price: "12€" },
      { name: "Soupe à l'Oignon", desc: "Oignons caramélisés, gruyère fondu, croûtons", price: "10€" },
      { name: "Tartare de Saumon", desc: "Saumon frais, avocat, citron vert, herbes", price: "16€" },
    ]
  },
  {
    category: "Plats Principaux",
    items: [
      { name: "Filet Mignon", desc: "Bœuf tendre, sauce au poivre, légumes de saison", price: "28€" },
      { name: "Risotto aux Champignons", desc: "Riz crémeux, champignons sauvages, parmesan", price: "22€" },
      { name: "Poulet Rôti", desc: "Poulet fermier, pommes de terre rôties, sauce jus", price: "24€" },
      { name: "Pâtes Carbonara", desc: "Spaghetti, guanciale, œuf, pecorino romano", price: "20€" },
    ]
  },
  {
    category: "Desserts",
    items: [
      { name: "Tiramisu", desc: "Mascarpone, café, cacao, biscuits à la cuillère", price: "9€" },
      { name: "Crème Brûlée", desc: "Vanille de Madagascar, caramel croquant", price: "10€" },
      { name: "Fondant au Chocolat", desc: "Chocolat noir 70%, cœur coulant, glace vanille", price: "11€" },
    ]
  },
  {
    category: "Boissons",
    items: [
      { name: "Café Espresso", desc: "Café d'exception, torréfaction artisanale", price: "3€" },
      { name: "Smoothie Tropical", desc: "Mangue, ananas, banane, lait de coco", price: "7€" },
      { name: "Vin Rouge Maison", desc: "Sélection du sommelier, verre 15cl", price: "8€" },
    ]
  }
];

export default function MenuPage() {
  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Notre Menu</h1>
        <p>Des plats préparés avec amour et des ingrédients de qualité</p>
      </div>

      {menuItems.map((section) => (
        <section key={section.category} className="menu-section">
          <h2 className="category-title">{section.category}</h2>
          <div className="menu-grid">
            {section.items.map((item) => (
              <div key={item.name} className="menu-card">
                <div className="menu-card-header">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p className="menu-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
