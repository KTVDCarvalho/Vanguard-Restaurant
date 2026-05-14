import React, { useState } from 'react';
import { FallbackImage } from '../components/FallbackImage';

// Special group menus with selection and reservation navigation.
const groupMenus = [
  {
    id: 'comfort',
    title: 'Comfort Menu',
    price: '€28.90 per person',
    details: ['Shared starter', 'Choice of main course', 'House dessert', 'Mineral water included'],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop', // Group dining
  },
  {
    id: 'premium',
    title: 'Premium Menu',
    price: '€36.90 per person',
    details: ['Special starter', 'Premium fish or meat', 'Gourmet dessert', 'Glass of wine'],
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop', // Fine dining
  },
  {
    id: 'event',
    title: 'Event Menu',
    price: '€44.50 per person',
    details: ['Welcome drink', 'Tasting course', 'Signature dessert', 'Personalized service'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop', // Event dining
  },
];

export function GroupMenuPage({ onNavigate }) {
  const [selected, setSelected] = useState('comfort');
  const currentItem = groupMenus.find((menu) => menu.id === selected);

  return (
    <section className="page-section group-page">
      <div className="section-header">
        <span className="eyebrow">Group Menus</span>
        <h2>Options designed for groups</h2>
        <p>Easy menus for events, meetings, and celebrations with transparent pricing.</p>
      </div>

      <div className="group-controls">
        <label htmlFor="group-menu-select">Choose a menu</label>
        <select id="group-menu-select" value={selected} onChange={(event) => setSelected(event.target.value)}>
          {groupMenus.map((menu) => (
            <option key={menu.id} value={menu.id}>
              {menu.title}
            </option>
          ))}
        </select>
      </div>

      <article className="group-details-card">
        <FallbackImage src={currentItem.image} alt={currentItem.title} />
        <h3>{currentItem.title}</h3>
        <p className="group-price">{currentItem.price}</p>
        <ul>
          {currentItem.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <button type="button" className="button button-primary" onClick={() => onNavigate('reservations')}>
          Book this menu
        </button>
      </article>

      <div className="group-info">
        <h3>How it works</h3>
        <p>
          Our group menus are prepared in advance to ensure fast service and polished presentation.
          Perfect for birthdays, business meetings, and family events.
        </p>
      </div>
    </section>
  );
}
