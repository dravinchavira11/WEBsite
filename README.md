# Trav's Body Shop — Premium Multi-Format Website

A complete, high-converting, agency-grade website built for **Trav's Body Shop** in Lakin, KS — delivered in three production-ready formats.

> "Collision Repair Done Right. Every Time."

![Rating](https://img.shields.io/badge/Google_Rating-5.0★-D97706)
![Location](https://img.shields.io/badge/Location-Lakin,_KS-1B2A4A)
![Pages](https://img.shields.io/badge/Pages-4-059669)

---

## Project Contents

```
WEBsite/
├── README.md                    ← you are here
├── docs/
│   ├── STRATEGY.md              ← Strategy, copy & design system
│   └── WEBFLOW_FRAMER_GUIDE.md  ← No-code build instructions
├── static/                      ← Format A: Static HTML (Tailwind CDN)
│   ├── index.html               ← Home
│   ├── about.html               ← About
│   ├── services.html            ← Services
│   └── contact.html             ← Contact
└── react-version/               ← Format B: React + Vite + Tailwind
    ├── package.json
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/          ← Navbar, Footer, ServiceCard, etc.
        └── pages/               ← Home, About, Services, Contact
```

---

## Business Summary

| Field | Value |
|---|---|
| **Business** | Trav's Body Shop |
| **Industry** | Auto Body / Collision Repair |
| **Address** | 1575 KS-25, Lakin, KS 67860 |
| **Phone** | (620) 355-7490 |
| **Hours** | Mon – Fri: 8am – 5pm |
| **Rating** | 5.0 / 5.0 (Google) |
| **Services** | Collision Repair • Suspension & Steering • Brake Services • Tire Sales |

---

## The 4 Pages

1. **Home** — Hero, trust bar, services preview, why choose us, testimonials, CTA
2. **About** — Story, values, trust statistics, CTA
3. **Services** — 4 alternating service deep-dives with benefits & CTAs
4. **Contact** — 3 info cards, form, map, location trust block

---

## Design System (at a glance)

- **Primary**: `#1B2A4A` (Deep Steel Blue)
- **Accent**: `#D97706` (Burnt Orange)
- **Dark**: `#0F172A` (near-black backgrounds)
- **Light**: `#F8FAFC` (off-white sections)
- **Font**: Inter (400 → 900)
- **Style**: Modern Local Premium — clean whitespace, bold typography, strong imagery

Full system in `docs/STRATEGY.md`.

---

## Format A — Static HTML

Zero-dependency, drop-into-any-host HTML files.

```bash
cd static
# Open any file in your browser, or serve:
python3 -m http.server 8000
# → http://localhost:8000
```

- Tailwind via CDN (no build step)
- Unsplash imagery (hot-linked)
- Clickable phone + map links
- Mobile hamburger menu + sticky call button
- Lighthouse-friendly, SEO-ready

---

## Format B — React + Vite

```bash
cd react-version
npm install
npm run dev          # http://localhost:5173
npm run build
npm run preview
```

**Stack**: React 18, React Router v6, Vite, Tailwind CSS 3.

**Architecture**:
- Shared layout (Navbar, Footer, MobileCallButton) in `App.jsx`
- 4 page components in `src/pages/`
- 8 reusable components in `src/components/`
- Clean prop-driven cards, heroes, and sections
- Controlled form with success state

---

## Format C — Webflow / Framer Build Guide

Step-by-step no-code instructions for recreating the site in Webflow or Framer, including:
- Class naming strategy (Finsweet Client-First inspired)
- Component structure & symbols
- Section-by-section layouts
- Animation timing & scroll effects
- CMS collection schemas (Services, Testimonials)
- SEO, publishing, and conversion checklist

Full guide in `docs/WEBFLOW_FRAMER_GUIDE.md`.

---

## Conversion Features

- Phone number clickable in header, footer, and contact page
- Primary "Get a Free Estimate" CTA above the fold on every page
- Sticky mobile "call now" floating button
- Short, non-intimidating contact form (6 fields)
- Testimonials rewritten from real Google reviews
- Trust signals (5-star rating, review count) placed strategically
- Every page ends with a strong CTA section

---

## License

Built as a custom commission for Trav's Body Shop. All content is property of the business owner.
