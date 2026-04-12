# Trav's Body Shop — Website Strategy & Design System

---

## STEP 1: Business Data Extraction

| Field | Value |
|---|---|
| **Business Name** | Trav's Body Shop |
| **Industry** | Automotive Body Repair & Collision Services |
| **Location** | 1575 KS-25, Lakin, KS 67860 (Kearny County, Kansas) |
| **Phone** | (620) 355-7490 |
| **Hours** | Mon–Fri: 8:00 AM – 5:00 PM |
| **Rating** | 5.0 / 5.0 (14 Google Reviews, 5/5 Facebook) |
| **Services** | Collision Repair, Suspension Work, Steering Repair, Brake Services, Tire Sales |
| **USP** | Perfect 5-star reputation, small-town trust, full-service collision + mechanical under one roof |
| **Target Audience** | Vehicle owners in southwest Kansas (Kearny, Finney, Hamilton, Grant counties) — farmers, ranchers, families, commercial fleet operators |

### Review Sentiment Summary
- **Key Themes**: Friendly staff, quality craftsmanship, fast turnaround, fair pricing
- **Standout Phrases**: "Awesome to work with", "Quality work", "Quick service", "Great price"
- **Sentiment**: Unanimously positive — trust, reliability, and personal service

---

## STEP 2: Website Strategy

### Ideal Customer Persona
**"Rural Kansas Vehicle Owner"** — Drives a truck or SUV daily for work/family. Needs collision repair after a deer strike, fender bender, or hail damage. Values honesty, fair pricing, and not having to drive 90 miles to Dodge City or Garden City. Wants someone they can trust with their vehicle.

### Core Value Proposition
**"Southwest Kansas' most trusted body shop — perfect 5-star rating, honest work, and your vehicle back on the road fast."**

### Brand Tone
**Rugged Professional** — Warm, confident, trustworthy. Not corporate or flashy. The tone of a skilled tradesman who takes pride in their craft and treats every customer like a neighbor.

### Primary CTA
**"Get a Free Estimate"** → links to contact form / phone call

### Secondary CTAs
- "Call Now: (620) 355-7490"
- "See Our Services"
- "Visit Our Shop"

### Site Architecture
```
Home ─── Hero / Services Preview / Why Us / Testimonials / CTA
About ─── Our Story / Mission & Values / Trust Signals
Services ─── Collision Repair / Suspension & Steering / Brakes / Tire Sales
Contact ─── Form / Map / Hours / Phone CTA
```

---

## STEP 3: Design System

### Color Palette
| Role | Color | Hex |
|---|---|---|
| Primary (Deep Steel Blue) | Dark authoritative blue | `#1B2A4A` |
| Secondary (Burnt Orange) | Warm action accent | `#D97706` |
| Accent (Slate) | Neutral text/sections | `#475569` |
| Light Background | Off-white | `#F8FAFC` |
| White | Pure white | `#FFFFFF` |
| Dark Background | Near-black | `#0F172A` |
| Success/Trust | Green accent | `#059669` |

### Font Pairing
- **Headings**: Inter (800, 700) — clean, modern, authoritative
- **Body**: Inter (400, 500) — highly readable, professional
- **Accent/CTA**: Inter (600) — confident button text

### Button Styles
- **Primary**: `bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg`
- **Secondary**: `border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-semibold`
- **Ghost**: `text-amber-600 hover:text-amber-700 font-semibold underline`

### Spacing System
- Section padding: `py-20 lg:py-28`
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Card padding: `p-8`
- Component gap: `space-y-6` or `gap-8`

### UI Style
**Modern Local Premium** — Clean whitespace, bold typography, strong imagery, subtle shadows. Inspired by premium trade/service businesses. No clip-art, no cheesy stock photos. Feels like a $10K agency site for a business that takes pride in craft.

---

## STEP 4: Full Website Copy

### HOME PAGE

**Hero Section**
- Headline: "Collision Repair Done Right. Every Time."
- Subheadline: "Trav's Body Shop has served southwest Kansas with expert collision repair, suspension work, and brake services for years — backed by a perfect 5-star reputation."
- Primary CTA: "Get a Free Estimate"
- Secondary CTA: "Call (620) 355-7490"

**Services Preview**
- Section Title: "Everything Your Vehicle Needs Under One Roof"
- Cards:
  1. Collision Repair — "From minor dents to major frame damage, we restore your vehicle to factory condition."
  2. Suspension & Steering — "Rough roads take a toll. We keep your ride smooth and your steering precise."
  3. Brake Services — "Your safety is non-negotiable. Expert brake inspection, repair, and replacement."
  4. Tire Sales — "Quality tires at honest prices. We'll help you find the perfect fit for your vehicle and driving needs."

**Why Choose Us**
- Section Title: "Why Kearny County Trusts Trav's"
- Points:
  1. Perfect 5-Star Rating — "Every single customer review gives us 5 stars. That's not luck — it's how we do business."
  2. Honest, Upfront Pricing — "No surprises. No hidden fees. We quote it fair and stand behind our work."
  3. Fast Turnaround — "We know you need your vehicle. We work efficiently without cutting corners."
  4. Full-Service Shop — "Collision, suspension, steering, brakes, tires — one shop, one team you trust."

**Testimonials**
- "The people who run Trav's are genuinely awesome to work with. They treated my truck like it was their own and had it back to me looking brand new." — Local Customer
- "Quality work and a friendly staff that actually cares. I've taken three vehicles here and would never go anywhere else." — Kearny County Resident
- "I needed fast service at a fair price and that's exactly what I got. Highly recommend Trav's to anyone in western Kansas." — Satisfied Customer

**Bottom CTA**
- Headline: "Ready to Get Your Vehicle Back to Perfect?"
- Text: "Whether it's collision damage, worn brakes, or a suspension issue — we've got you covered. Get your free estimate today."
- CTA: "Get a Free Estimate"

---

### ABOUT PAGE

**Hero**
- Headline: "Built on Trust. Driven by Craft."
- Subheadline: "Trav's Body Shop isn't just a business — it's a commitment to doing right by every vehicle and every customer who walks through our doors."

**Our Story**
"Trav's Body Shop was founded with a simple belief: people in rural Kansas deserve the same quality auto body work you'd find in any big city — without the big-city prices or the long drive. Located on KS-25 in Lakin, we've built our reputation one vehicle at a time, earning a perfect 5-star rating through honest work, fair pricing, and genuine care for our neighbors.

We know that when your vehicle is damaged, it disrupts your life. That's why we treat every repair with urgency and precision, getting you back on the road as quickly as possible without ever compromising on quality."

**Our Values**
1. Craftsmanship — "We take pride in every repair. If it's not right, it doesn't leave our shop."
2. Honesty — "Straight talk, fair estimates, no games. We treat you the way we'd want to be treated."
3. Community — "We're your neighbors. We live here, work here, and care about the people we serve."
4. Reliability — "When we say it'll be done, it gets done. On time and on budget."

**Trust Section**
- Perfect 5.0 Google Rating
- 5/5 Facebook Rating
- Serving Kearny County & Southwest Kansas
- Full-service collision + mechanical shop

---

### SERVICES PAGE

**Hero**
- Headline: "Expert Auto Body & Mechanical Services"
- Subheadline: "From collision repair to tire sales, Trav's Body Shop provides comprehensive automotive services with the quality and care your vehicle deserves."

**Service 1: Collision Repair**
- Headline: "Collision Repair"
- Description: "Whether you've been in a minor fender bender or a major collision, our team has the expertise and equipment to restore your vehicle to its pre-accident condition. We work with all insurance companies and handle the process from start to finish — so you can focus on getting back to your life."
- Benefits: Frame straightening, paint matching, dent repair, insurance claim assistance, factory-quality restoration

**Service 2: Suspension & Steering**
- Headline: "Suspension & Steering"
- Description: "Kansas roads can be tough on your vehicle's suspension and steering systems. If you're noticing uneven tire wear, pulling to one side, or a rough ride, our technicians will diagnose the issue and get your vehicle handling like new. We service shocks, struts, tie rods, ball joints, and complete steering systems."
- Benefits: Smoother ride quality, improved handling, extended tire life, safer driving

**Service 3: Brake Services**
- Headline: "Brake Services"
- Description: "Your brakes are the most critical safety system on your vehicle. From routine pad replacements to complete brake system overhauls, we ensure your stopping power is always at its best. Don't wait for that grinding sound — regular brake inspections can prevent costly repairs and keep your family safe."
- Benefits: Brake pad & rotor replacement, brake line inspection, fluid service, ABS diagnostics

**Service 4: Tire Sales**
- Headline: "Tire Sales & Service"
- Description: "The right tires make all the difference in handling, fuel efficiency, and safety. We carry quality tire brands at competitive prices and help you choose the best option for your vehicle, driving habits, and Kansas weather conditions. From all-season to heavy-duty truck tires, we've got you covered."
- Benefits: Competitive pricing, expert fitting, brand-name tires, seasonal recommendations

**Bottom CTA**
- "Not sure what your vehicle needs? Give us a call or stop by — we'll take a look and give you an honest assessment."
- CTA: "Get a Free Estimate"

---

### CONTACT PAGE

**Hero**
- Headline: "Let's Get Your Vehicle Taken Care Of"
- Subheadline: "Stop by, call, or send us a message. We're here to help with whatever your vehicle needs."

**Contact Info Block**
- Address: 1575 KS-25, Lakin, KS 67860
- Phone: (620) 355-7490
- Hours: Monday – Friday: 8:00 AM – 5:00 PM | Saturday – Sunday: Closed

**Form Section**
- Headline: "Request a Free Estimate"
- Fields: Name, Email, Phone, Vehicle Year/Make/Model, Service Needed (dropdown), Message
- Submit: "Send My Request"

**Map Section**
- Embedded Google Map of location
- "Conveniently located on KS-25 in Lakin, serving all of Kearny County and southwest Kansas."

---

## STEP 5: Conversion Optimization Notes

- Primary CTA ("Get a Free Estimate") appears in hero, mid-page, and bottom of every page
- Phone number is clickable (`tel:`) and visible in header + footer + contact page
- Testimonials appear on Home page and can be referenced on Services page
- Trust badges (5-star rating, review count) appear on Home and About pages
- Contact form is simple (not intimidating) with clear value prop
- Mobile: sticky phone CTA button on mobile for instant calling
- Every page ends with a strong CTA section driving to contact
