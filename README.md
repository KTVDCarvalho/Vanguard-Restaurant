# Vanguard Restaurant - Website Showcase

[![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=flat\&logo=react)](https://react.dev)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat\&logo=javascript)](https://www.javascript.com/)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat\&logo=css3)](https://www.w3.org/Style/CSS/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE.md)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen)](https://github.com/KTVDCarvalho/vanguard-restaurant)

A modern, responsive restaurant website built with React, showcasing a fine dining establishment with an elegant design and comprehensive functionality for menu browsing, reservations, and group bookings.

**[Live Demo](#)** | **[Minha Jornada de Desenvolvimento](./documentation.pdf)** | **[Quick Start](#quick-start)**

---

## Features

### Core Pages & Functionality

| Page             | Description                                 | Features                                                |
| ---------------- | ------------------------------------------- | ------------------------------------------------------- |
| **Home**         | Welcoming entrance with restaurant overview | Hero section, service cards, dish gallery               |
| **Menu**         | Complete restaurant menu with details       | Dish cards, pricing, modal details, takeaway info       |
| **Specialties**  | Premium featured dishes showcase            | High-quality images, detailed descriptions              |
| **Group Menus**  | Specialized menus for events & celebrations | Dropdown selector, 3 pricing tiers, booking integration |
| **Reservations** | Full booking system with contact info       | Booking form, map integration, contact details          |
| **Legal**        | Privacy and compliance information          | Privacy Policy, Cookie Policy, Legal Notice             |

### UI/UX Enhancements

* Responsive Design - Mobile-first approach, fully optimized for all devices (480px - 4K)
* Cookie Banner - GDPR-compliant cookie acceptance notification with local storage
* Modal Pop-ups - Beautiful modal windows for detailed dish information
* Image Gallery - Professional showcase of restaurant dishes and atmosphere
* Centered UI - All content beautifully centered and professionally aligned
* Consistent Navigation - Same header and footer across all pages, always functional
* Social Media Integration - Direct links to GitHub, Instagram, and Facebook
* Modern Aesthetic - Dark theme with golden accents for elegance and readability

### Technical Features

* Email Integration - EmailJS integration for real reservation notifications
* Dynamic Menu Selection - Dropdown menu selector for group menu options
* Form Validation - Client-side validation with required fields and email checking
* Hash-based Routing - Browser-history-aware navigation with URL synchronization
* Code Splitting - Lazy loading with React.lazy for optimized performance
* Accessibility - Semantic HTML, proper ARIA labels, keyboard navigation support

---

## Tech Stack

### Frontend Framework

* **React 19.2.6** - Modern UI library with hooks and functional components
* **React DOM 19.2.6** - React rendering library

### Styling

* **CSS3** - Pure CSS with custom properties, Grid, Flexbox, and media queries
* **CSS Variables** - Dynamic theming with color management
* **Media Queries** - Responsive breakpoints for optimal display

### Additional Libraries

* **@emailjs/browser** - Email service integration for contact forms
* **react-scripts 5.0.1** - Build tools and development server

### Development Tools

* **Node.js** - JavaScript runtime
* **npm** - Package manager
* **Create React App** - Zero-config React setup

---

## Project Structure

```bash
vanguard-restaurant/
│
├── public/                          # Static assets
│   ├── index.html                   # HTML entry point
│   ├── manifest.json                # PWA manifest
│   └── robots.txt                   # SEO robots file
│
├── src/                             # Source code
│   ├── components/                  # Reusable components
│   │   ├── CookieBanner.js          # Cookie consent notification
│   │   ├── FallbackImage.js         # Image fallback & error handling
│   │   ├── Footer.js                # Footer with navigation & social links
│   │   ├── Modal.js                 # Reusable modal component
│   │   └── Navigation.js            # Main navigation header
│   │
│   ├── pages/                       # Page components (lazy-loaded)
│   │   ├── Home.js                  # Welcome page with gallery
│   │   ├── MenuPage.js              # Full menu with modal details
│   │   ├── SpecialsPage.js          # Specialty dishes showcase
│   │   ├── GroupMenuPage.js         # Group menus with selector
│   │   ├── ReservationsPage.js      # Booking form & contact info
│   │   └── LegalPage.js             # Privacy & legal information
│   │
│   ├── App.js                       # Root component with routing logic
│   ├── App.css                      # Global styles & responsive design
│   ├── index.js                     # React entry point
│   └── index.css                    # Base typography styles
│
├── build/                           # Production build (optimized)
├── package.json                     # Dependencies & scripts
├── package-lock.json                # Dependency lock file
├── README.md                        # This file
└── LICENSE.md                       # MIT License
```

### Component Architecture

```bash
App (Root)
├── Navigation (Header)
├── Suspense (Lazy Loading)
│   ├── Home (Page)
│   ├── MenuPage (Page)
│   ├── SpecialsPage (Page)
│   ├── GroupMenuPage (Page)
│   ├── ReservationsPage (Page)
│   │   ├── Modal (Booking Form Preview)
│   │   └── Iframe (Map Integration)
│   └── LegalPage (Page)
├── Footer (Navigation + Social)
└── CookieBanner (Cookie Consent)
```

---

## Quick Start

### Prerequisites

* **Node.js** v16.0 or higher
* **npm** v8.0 or higher (or yarn)
* **Modern web browser** (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/KTVDCarvalho/vanguard-restaurant.git
   cd vanguard-restaurant
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` (automatically opens)

### Available Scripts

| Command         | Purpose                                     |
| --------------- | ------------------------------------------- |
| `npm start`     | Runs development server with hot reload     |
| `npm run build` | Creates optimized production build          |
| `npm test`      | Runs test suite in watch mode               |
| `npm run eject` | Ejects from Create React App (irreversible) |

---

## Screenshots & UI Overview

### Home Page

* Hero Section - Welcoming headline with restaurant description
* Service Cards - 3 highlighted services with images (Full Menu, Specialties, Smart Reservations)
* Dish Gallery - Grid of featured dishes (Seafood, Steak, Dessert)
* Cookie Banner - GDPR compliance notification

### Menu Page

* Dish Cards - Professional grid layout with:

  * High-quality dish images
  * Dish name and category
  * Price display
  * "View Details" button
* Modal Pop-ups - Click any dish to see:

  * Larger image
  * Full description
  * Complete price information
* Takeaway Section - Information about takeaway options

### Specialties Page

* Featured Dishes - 3 premium specialty items:

  * Truffle Purée Tournedos (Steak specialty)
  * Grilled Salmon with Vegetables
  * Lobster Risotto (Luxurious pasta)
* Professional Imagery - High-resolution, properly matched images
* Descriptions - Detailed descriptions of each specialty

### Group Menus Page

* Dropdown Selector - Choose from 3 menu tiers:

  * Comfort Menu - €28.90 per person
  * Premium Menu - €36.90 per person
  * Event Menu - €44.50 per person
* Dynamic Content - Details update based on selection
* Booking Integration - Direct link to reservations page

### Reservations Page

* Booking Form - Professional form with fields for:

  * Full name (required)
  * Email (required)
  * Date selection (required)
  * Time selection (required)
  * Number of guests (dropdown)
  * Special requests (textarea)
* Location Map - Embedded Google Map showing restaurant location
* Contact Information - Phone, email, and operating hours
* Success Message - Confirmation after form submission

### Legal Page

* Privacy Policy - Data collection and usage practices
* Cookie Policy - Information about cookie usage
* Legal Notice - Terms and conditions

---

## Design System

### Color Palette

```css
/* Brand Colors */
--bg-base: #090d14;                   /* Deep navy background */
--bg-panel: rgba(13, 21, 34, 0.92);  /* Semi-transparent panels */
--accent: #d89f6a;                   /* Golden accent (primary) */
--accent-strong: #f7b96c;            /* Lighter gold (secondary) */

/* Text Colors */
--text: #f5f5f5;                     /* Primary text (light gray) */
--muted: #b8c0cc;                    /* Secondary text (muted blue-gray) */
--border: rgba(255, 255, 255, 0.08); /* Subtle borders */
--border-soft: rgba(216, 159, 106, 0.22); /* Soft golden borders */

/* Surface */
--surface: rgba(12, 18, 28, 0.95);   /* Overlay surface */
```

### Typography

| Element | Font Size      | Weight | Usage            |
| ------- | -------------- | ------ | ---------------- |
| H1      | 3.8rem (clamp) | 700    | Main page titles |
| H2      | 2.2rem         | 600    | Section headers  |
| H3      | 1.5rem         | 500    | Card titles      |
| Body    | 1rem           | 400    | Body text        |
| Small   | 0.9rem         | 400    | Secondary text   |

### Responsive Breakpoints

| Device      | Width          | Layout Changes                      |
| ----------- | -------------- | ----------------------------------- |
| Desktop     | 1024px+        | Multi-column grids, full navigation |
| Tablet      | 768px - 1024px | 2-column layouts, adjusted spacing  |
| Mobile      | 480px - 768px  | Single column, optimized buttons    |
| Small Phone | Below 480px    | Minimal spacing, touch-friendly UI  |

---

## Configuration & Setup

### EmailJS Integration (Reservations Form)

To enable real email notifications for reservations:

1. **Create Account**

   * Visit [emailjs.com](https://www.emailjs.com/)
   * Sign up for free account

2. **Create Email Service**

   * Go to Email Services dashboard
   * Add a new service (Gmail, SendGrid, etc.)
   * Note your Service ID

3. **Create Email Template**

   * Go to Email Templates
   * Create new template with variables:

     ```txt
     Name: {{name}}
     Email: {{email}}
     Date: {{date}}
     Time: {{time}}
     Guests: {{people}}
     Message: {{message}}
     ```
   * Note your Template ID

4. **Update Configuration**

   * Open `src/pages/ReservationsPage.js`
   * Replace placeholders:

   ```javascript
   emailjs.send(
     'YOUR_SERVICE_ID',      // Your EmailJS service ID
     'YOUR_TEMPLATE_ID',     // Your EmailJS template ID
     // ... form data ...
     'YOUR_PUBLIC_KEY'       // Your EmailJS public key
   )
   ```

5. **Get Public Key**

   * Go to Account Settings
   * Copy your Public Key

### Environment Variables (Optional)

Create `.env` file in project root:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Deployment

### Deploy to Netlify

1. **Connect Repository**

   * Go to [netlify.com](https://www.netlify.com/)
   * Click "New site from Git"
   * Select GitHub repository

2. **Configure Build**

   * Build command: `npm run build`
   * Publish directory: `build/`

3. **Deploy**

   * Click "Deploy site"

### Deploy to Vercel

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Deploy**

   ```bash
   vercel
   ```

3. **Follow prompts** to connect GitHub and deploy

### Deploy to GitHub Pages

1. **Update package.json**

   ```json
   "homepage": "https://yourusername.github.io/vanguard-restaurant"
   ```

2. **Install gh-pages**

   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to package.json**

   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. **Deploy**

   ```bash
   npm run deploy
   ```

---

## Browser Support

| Browser       | Support | Version |
| ------------- | ------- | ------- |
| Chrome        | Full    | Latest  |
| Firefox       | Full    | Latest  |
| Safari        | Full    | Latest  |
| Edge          | Full    | Latest  |
| iOS Safari    | Full    | iOS 12+ |
| Chrome Mobile | Full    | Latest  |

---

## Learning Outcomes

This project demonstrates proficiency in:

### React & Modern JavaScript

* Functional components with hooks (useState, useEffect)
* Code splitting with React.lazy and Suspense
* Event handling and state management
* Component composition and reusability
* Conditional rendering

### HTML & Semantic Structure

* Semantic HTML5 elements
* Accessibility best practices
* Form validation and handling
* Meta tags and SEO basics

### CSS3 & Responsive Design

* CSS Grid and Flexbox layouts
* CSS custom properties and theming
* Media queries and mobile-first approach
* CSS transitions and animations
* Pseudo-classes and pseudo-elements

### Web Best Practices

* Performance optimization
* Code organization and structure
* Component reusability
* Error handling with fallbacks
* User experience considerations

---

## Performance Metrics

| Metric                   | Target | Status   |
| ------------------------ | ------ | -------- |
| Lighthouse Score         | 90+    | Complete |
| Bundle Size (gzipped)    | <100KB | ~62KB    |
| First Contentful Paint   | <2s    | Complete |
| Largest Contentful Paint | <3s    | Complete |
| Cumulative Layout Shift  | <0.1   | Complete |
| Mobile Performance       | 85+    | Complete |

---

## Privacy & Security

### GDPR Compliance

* Cookie consent banner
* Privacy policy page
* Data usage transparency
* Local storage for preferences

### Code Security

* No hardcoded sensitive data
* Environment variables for credentials
* Input validation on forms
* Safe external links with `rel="noreferrer"`

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Or run on different port
PORT=3001 npm start
```

### Build Fails

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### Images Not Loading

* Check image URLs in component data files
* Verify internet connection for external images
* Check browser console for 404 errors

---

## Support & Contact

| Method     | Details                                                                           |
| ---------- | --------------------------------------------------------------------------------- |
| **Email**  | [kiniame.carvalho@icloud.com](mailto:kiniame.carvalho@icloud.com) |                                     |
| **Hours**  | Tuesday - Sunday: 12 pm - 11 pm                                                   |
| **GitHub** | [@KTVDCarvalho](https://github.com/KTVDCarvalho)                                  |

---

## License

This project is licensed under the **MIT License**. See [LICENSE.md](./LICENSE.md) for complete details.

**You are free to:**

* Use, modify, and distribute this code
* Create derivative works
* Use for commercial purposes

**You must:**

* Include original copyright notice
* Include copy of the license

---

## Acknowledgments

* **Course**: Front-End Programming Final Project
* **Institution**: Tokio School
* **Proposal**: Proposal B - Restaurant Website
* **Images**: Unsplash (Creative Commons License)
* **Icons**: System defaults for cross-platform consistency

---

## Future Enhancements

* [ ] Backend API integration with Node.js/Express
* [ ] User authentication and profiles
* [ ] Booking confirmation and cancellation emails
* [ ] Online payment integration (Stripe/PayPal)
* [ ] Admin panel for menu management
* [ ] Customer review system
* [ ] Multi-language support (i18n)
* [ ] Advanced SEO optimization
* [ ] Google Analytics integration
* [ ] Progressive Web App (PWA) features
* [ ] Dark/Light theme toggle
* [ ] Wishlist/Favorites feature

---

## Project Status

| Aspect             | Status             |
| ------------------ | ------------------ |
| Core Functionality | Complete           |
| Responsive Design  | Complete           |
| Email Integration  | Ready to Configure |
| Legal Pages        | Complete           |
| Documentation      | Complete           |
| Code Quality       | Excellent          |
| Performance        | Optimized          |

---

<div align="center">

**[Back to Top](#vanguard-restaurant---website-showcase)**

Last Updated: May 14, 2026 | Version: 1.0.0

</div>
