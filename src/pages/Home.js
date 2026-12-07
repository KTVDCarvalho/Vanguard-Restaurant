import React from 'react';
import { FallbackImage } from '../components/FallbackImage';

// This page presents the restaurant identity and a visual gallery of dishes.
const galleryItems = [
  {
    title: 'Seafood Tasting',
    description: 'A fresh selection of ocean flavors.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop',
  },
  {
    title: 'Premium Grilled Steak',
    description: 'Sophisticated dishes with carefully selected ingredients.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
  },
  {
    title: 'Chocolate Dessert',
    description: 'The perfect sweet ending for any meal.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop',
  },
];

const introItems = [
  {
    title: 'Full Menu',
    description: 'Starters, main courses, and desserts made with selected ingredients.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop', // Restaurant menu image
  },
  {
    title: 'Specialties',
    description: 'Exclusive dishes created to delight the senses in every bite.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop', // Gourmet dish
  },
  {
    title: 'Smart Reservations',
    description: 'Easy booking with fast forms and personalized service.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop', // Restaurant interior
  },
];

export function Home({ onNavigate }) {
  return (
    <section className="page-section home-page">
      <div className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Lisbon · Contemporary dining</span>
          <h1>Flavors worth gathering for.</h1>
          <p>
            Seasonal ingredients, generous hospitality and a table for every kind of occasion.
          </p>
          <div className="hero-actions">
            <button type="button" className="button button-primary" onClick={() => onNavigate('reservations')}>
              Reserve a table
            </button>
            <button type="button" className="button button-secondary" onClick={() => onNavigate('menu')}>
              Explore the menu
            </button>
          </div>
          <div className="hero-stats" aria-label="Restaurant highlights">
            <div className="hero-stat"><strong>12+</strong><span>signature dishes</span></div>
            <div className="hero-stat"><strong>Tue–Sun</strong><span>open for dinner</span></div>
            <div className="hero-stat"><strong>Lisbon</strong><span>world flavors</span></div>
          </div>
        </div>
      </div>

      <div className="intro-cards">
        {introItems.map((item) => (
          <article key={item.title} className="card">
            <FallbackImage src={item.image} alt={item.title} />
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="gallery-section">
        <h2>Dish Gallery</h2>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article key={item.title} className="gallery-card">
              <FallbackImage src={item.image} alt={item.title} />
              <div className="gallery-card-text">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
