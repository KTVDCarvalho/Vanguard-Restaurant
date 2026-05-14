import React from 'react';
import { FallbackImage } from '../components/FallbackImage';

// Page dedicated to the restaurant's featured specialties.
const specialties = [
  {
    name: 'Truffle Purée Tournedos',
    description: 'Juicy steak with creamy purée and truffle notes.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
  },
  {
    name: 'Grilled Salmon with Vegetables',
    description: 'Fresh salmon with citrus glaze and seasonal vegetables.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop',
  },
  {
    name: 'Lobster Risotto',
    description: 'Luxurious risotto with lobster and freshly grated parmesan.',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop',
  },
];

export function SpecialsPage() {
  return (
    <section className="page-section specials-page">
      <div className="section-header">
        <span className="eyebrow">Specialties</span>
        <h2>Most celebrated dishes</h2>
        <p>
          Our culinary highlights with stylish imagery that showcases quality and presentation.
        </p>
      </div>

      <div className="specials-grid">
        {specialties.map((item) => (
          <article key={item.name} className="special-card">
            <FallbackImage src={item.image} alt={item.name} />
            <div className="special-card-text">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
