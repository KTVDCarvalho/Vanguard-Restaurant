import React from 'react';

// The navigation menu is rendered on every page and keeps the experience consistent.
const menuItems = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'specials', label: 'Specialties' },
  { id: 'groups', label: 'Group Menus' },
  { id: 'reservations', label: 'Reservations' },
];

export function Navigation({ page, onNavigate }) {
  return (
    <header className="site-header">
      <div className="brand" role="button" tabIndex="0" onClick={() => onNavigate('home')} onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onNavigate('home');
      }}>
        Vanguard Restaurant
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
