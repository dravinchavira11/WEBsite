# Trav's Body Shop — React Version

Premium, production-ready React website for Trav's Body Shop in Lakin, KS.

## Stack
- **React 18** + **React Router v6**
- **Vite** (fast dev + build)
- **Tailwind CSS 3** (utility-first styling)
- **Inter** (Google Fonts)

## Getting Started
```bash
npm install
npm run dev       # start dev server on http://localhost:5173
npm run build     # production build
npm run preview   # preview production build
```

## Project Structure
```
react-version/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx             # entry
    ├── App.jsx              # routes
    ├── index.css            # tailwind + globals
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── PageHero.jsx
    │   ├── SectionHeading.jsx
    │   ├── ServiceCard.jsx
    │   ├── TestimonialCard.jsx
    │   ├── CTASection.jsx
    │   └── MobileCallButton.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Services.jsx
        └── Contact.jsx
```

## Features
- Fully responsive, mobile-first design
- Sticky mobile "call now" button
- React Router navigation
- Controlled form with success state
- Component-based architecture — easy to extend
- SEO-friendly meta tags and semantic HTML
