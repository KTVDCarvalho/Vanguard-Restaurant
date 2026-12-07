import React, { Suspense, useEffect, useState } from 'react';
import './App.css';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
const Home = React.lazy(() => import('./pages/Home').then((mod) => ({ default: mod.Home })));
const MenuPage = React.lazy(() => import('./pages/MenuPage').then((mod) => ({ default: mod.MenuPage })));
const SpecialsPage = React.lazy(() => import('./pages/SpecialsPage').then((mod) => ({ default: mod.SpecialsPage })));
const GroupMenuPage = React.lazy(() => import('./pages/GroupMenuPage').then((mod) => ({ default: mod.GroupMenuPage })));
const ReservationsPage = React.lazy(() => import('./pages/ReservationsPage').then((mod) => ({ default: mod.ReservationsPage })));
const LegalPage = React.lazy(() => import('./pages/LegalPage').then((mod) => ({ default: mod.LegalPage })));

// App is the root component for the restaurant portfolio site.
// It keeps the current page in state and synchronizes the browser hash
// so that the user can navigate directly to a section via URL.
function App() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setPage(hash);
    }
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#${page}`);
  }, [page]);

  return (
    <div className="app-shell">
      <Navigation page={page} onNavigate={setPage} />

      <main className="page-container">
        <Suspense fallback={<div className="loading-state">Loading page...</div>}>
          {page === 'home' && <Home onNavigate={setPage} />}
          {page === 'menu' && <MenuPage />}
          {page === 'specials' && <SpecialsPage />}
          {page === 'groups' && <GroupMenuPage onNavigate={setPage} />}
          {page === 'reservations' && <ReservationsPage />}
          {page === 'legal' && <LegalPage />}
        </Suspense>
      </main>

      <Footer onNavigate={setPage} />
      <CookieBanner />
    </div>
  );
}

export default App;
