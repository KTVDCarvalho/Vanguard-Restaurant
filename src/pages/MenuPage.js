import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { FallbackImage } from '../components/FallbackImage';

// Each dish has a modal view so the user can click and learn more details.
const menuItems = [
  {
    id: 'ceviche',
    name: 'Vanguard Ceviche',
    category: 'Starters',
    price: '€12.50',
    description: 'Fresh fish marinated in citrus, served with toasted corn and cilantro.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop',
  },
  {
    id: 'risotto',
    name: 'Mushroom Risotto',
    category: 'Main Courses',
    price: '€18.90',
    description: 'Creamy risotto with wild mushrooms and a hint of thyme.',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop',
  },
  {
    id: 'tataki',
    name: 'Tuna Tataki',
    category: 'Main Courses',
    price: '€21.50',
    description: 'Seared tuna with sesame and sweet soy glaze.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop',
  },
  {
    id: 'mousse',
    name: 'Chocolate Mousse',
    category: 'Desserts',
    price: '€7.50',
    description: 'Light dessert with dark chocolate and hazelnut crumble.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop',
  },
  {
    id: 'takeaway',
    name: 'Takeaway Menu',
    category: 'Takeaway',
    price: '€15.90',
    description: 'A balanced selection to enjoy at home with starter, main course, and dessert.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
  },
];

export function MenuPage() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section className="page-section menu-page">
      <div className="section-header">
        <span className="eyebrow">Menu</span>
        <h2>Discover our dishes</h2>
        <p>Complete menu with descriptions and takeaway options for meals at home.</p>
      </div>

      <div className="menu-grid">
        {menuItems.map((dish) => (
          <article key={dish.id} className="dish-card">
            <FallbackImage src={dish.image} alt={dish.name} />
            <div className="dish-card-body">
              <div>
                <h3>{dish.name}</h3>
                <span className="dish-category">{dish.category}</span>
              </div>
              <p>{dish.price}</p>
            </div>
            <button type="button" className="button button-secondary" onClick={() => setSelectedItem(dish)}>
              View details
            </button>
          </article>
        ))}
      </div>

      <div className="menu-text-block">
        <h3>Takeaway Menu</h3>
        <p>
          For takeaway, we offer selected dishes in sustainable packaging with fast pickup.
          Perfect for enjoying our cuisine at home.
        </p>
      </div>

      <Modal isOpen={Boolean(selectedItem)} onClose={() => setSelectedItem(null)} title={selectedItem?.name || ''}>
        {selectedItem && (
          <div>
            <FallbackImage className="modal-image" src={selectedItem.image} alt={selectedItem.name} />
            <p>{selectedItem.description}</p>
            <p className="modal-price">Price: {selectedItem.price}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
