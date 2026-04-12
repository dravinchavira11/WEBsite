# Webflow & Framer Build Guide — Trav's Body Shop

Complete step-by-step instructions to recreate the Trav's Body Shop website in **Webflow** and **Framer**.

---

## Part 1: Webflow Build Guide

### 1. Project Setup
1. Create a new blank project in Webflow.
2. In **Project Settings → Fonts**, add Google Font "Inter" (weights: 400, 500, 600, 700, 800, 900).
3. In **Project Settings → General**, set primary brand color: `#D97706` (amber), secondary: `#1B2A4A`, dark bg: `#0F172A`.
4. Create 4 pages: `Home`, `About`, `Services`, `Contact`.

### 2. Global Style Variables
Create the following in **Style Manager → Variables**:

| Name | Value |
|---|---|
| `--color-primary` | `#1B2A4A` |
| `--color-accent` | `#D97706` |
| `--color-accent-hover` | `#B45309` |
| `--color-dark` | `#0F172A` |
| `--color-slate-50` | `#F8FAFC` |
| `--color-slate-900` | `#0F172A` |
| `--font-heading` | `Inter, sans-serif` |

### 3. Reusable Components (Symbols)

#### Navbar (Symbol)
- Structure: Fixed `Section → Container → Flex (justify-between, align-center)`
- Left: Logo (text + square block) — Class: `nav_logo`
- Middle: Link List (hidden on mobile) — Class: `nav_links`
- Right: Button "(620) 355-7490" — Class: `btn_primary`
- Hamburger (shown on mobile): Class: `nav_menu-btn`
- Background: `#0F172A` at 95% opacity, backdrop blur
- Fixed position, top 0, z-index 50

#### Footer (Symbol)
- Background: `#020617`
- Grid: `1fr 1fr 1fr 1fr` (4 columns on desktop, 1 column on mobile)
- Column 1 (spans 2): Logo + description + rating
- Column 2: Quick Links
- Column 3: Visit Us
- Bottom bar: copyright + tagline

### 4. Class Naming Strategy (BEM-inspired)
Use **Finsweet Client-First** or a similar consistent convention:

```
section_hero            — section-level wrappers
container_large         — max-width containers
heading_xl              — typography
btn_primary / btn_ghost — buttons
card_service            — cards
grid-service_list       — grids
text-color_amber        — utilities
```

### 5. Home Page — Section Breakdown

#### Section 1: Hero (`section_hero-home`)
- **Layout**: `display: flex; min-height: 92vh; align-items: center; position: relative;`
- Background: Unsplash image (`object-fit: cover; position: absolute; inset: 0`)
- Overlay: Absolute div with linear gradient `rgba(15,23,42,0.92) → rgba(217,119,6,0.35)`
- Content: Container → max-width 768px
  - Rating badge pill (border, rounded-full, amber text)
  - H1 — 72px, font-weight 800, line-height 1.05
  - Paragraph — 20px, slate-200
  - Flex row with 2 buttons

**Animations (Webflow Interactions)**:
- On page load: Headline → opacity 0→1, translateY 24px→0, duration 800ms
- Subtitle: delayed 200ms
- Buttons: delayed 400ms

#### Section 2: Trust Bar
- Background: `#0F172A`, py 32px
- Grid: 4 columns (1fr each), gap 32px
- Each stat: H3 (large amber number) + small slate-400 label

#### Section 3: Services Preview
- Background: `#F8FAFC`, py 112px
- Heading block (centered, max-w 768)
- CMS Collection recommended: `services` (see CMS section below)
- Grid: 4 columns on desktop, 2 on tablet, 1 on mobile
- Card structure:
  - Image (h 192px, object-cover)
  - Body: h3 + paragraph + link
  - Hover: shadow-xl, image scale 1.05

**Animation**: On scroll into view — fade up stagger, 100ms delay each card.

#### Section 4: Why Choose Us
- Background: white, py 112px
- Grid: 2 columns (image left, content right)
- Image: rounded-2xl, h 540px, shadow-2xl
- Right side: 4 feature items in vertical stack
  - Each: Icon square (48x48, amber-100 bg) + Text block

#### Section 5: Testimonials
- Background: `#0F172A`, text white
- Heading block
- Grid: 3 columns
- Card: slate-800 bg, border slate-700, rounded-2xl, p 32px
  - Stars → Quote → Avatar + Name + Location

#### Section 6: CTA Banner
- Background: linear-gradient `#D97706 → #B45309`
- Centered content, py 112px
- H2 + Paragraph + 2 buttons (white + outline)

### 6. About Page
- Hero (min-h 60vh, same structure as home hero)
- Story section (2-col grid: image with floating stat card + text block)
- Values section: 4-column card grid on slate-50 bg
- Trust Stats: 4-column grid on dark bg
- CTA banner

### 7. Services Page
- Hero
- **4 alternating service sections** (bg-white → bg-slate-50)
- Each: 2-col grid, image + content (swap order every other)
- Service badge pill + H2 + description + bullet list + CTA button
- CTA banner

### 8. Contact Page
- Hero (min-h 55vh)
- 3 info cards (overlap hero with negative margin top)
- 2-col grid: Form (left) + Map embed + info block (right)
- Form fields use Webflow native form element
  - Name, Phone, Email, Vehicle, Service (select), Message
- Map: HTML Embed → iframe from Google Maps

### 9. CMS Suggestions (Optional but Recommended)

#### Collection: `Services`
Fields:
- `name` (Plain Text)
- `slug` (Slug)
- `short-description` (Plain Text)
- `long-description` (Rich Text)
- `image` (Image)
- `benefits` (Multi-Reference or Plain Text list)
- `order` (Number)

Use on Services page for dynamic content; use on Home for the services preview.

#### Collection: `Testimonials`
Fields:
- `name` (Plain Text)
- `location` (Plain Text)
- `quote` (Plain Text)
- `initial` (Plain Text, 1 char)

Use on Home in testimonials grid.

### 10. Interactions & Animations
| Element | Trigger | Effect |
|---|---|---|
| Hero H1 | Page load | Fade up 24px, 800ms, ease-out |
| Service cards | On scroll into view | Fade up stagger 100ms |
| Why Us image | On scroll | Parallax scroll, 10% |
| CTA banner buttons | Hover | Background swap, scale 1.02 |
| Navbar | Scroll past 100px | Background opacity 100% + shadow |

### 11. SEO & Settings
- Page Title template: `{Page Name} | Trav's Body Shop — Lakin, KS`
- Meta description per page (use STRATEGY.md copy)
- Open Graph image: hero shot of shop
- Favicon: "T" letter mark matching the logo

### 12. Publishing
- Connect custom domain (e.g., `travsbodyshop.com`)
- Enable HTTPS
- Add Webflow form email notifications → owner's email
- Optional: add Google Analytics + Google Search Console

---

## Part 2: Framer Build Guide

### 1. Project Setup
1. Create new Framer project → blank template.
2. Add font **Inter** from Google Fonts in Assets.
3. Set page background color to `#F8FAFC`.
4. Add 4 pages: `/`, `/about`, `/services`, `/contact`.

### 2. Design Tokens (Styles)
Open **Styles** panel → create:
- **Colors**: Primary `#1B2A4A`, Accent `#D97706`, Dark `#0F172A`, Slate50 `#F8FAFC`
- **Text Styles**: H1-72, H2-56, H3-24, Body-18, Caption-14
- **Effects**: Shadow-card (0 20px 40px rgba(0,0,0,0.1))

### 3. Components

#### Navbar (Component)
1. Create new Component → name it `Navbar`.
2. Frame, width fill, height 80px, position fixed top, z-index 50.
3. Background: `#0F172A` with 95% opacity, backdrop blur 12px.
4. Horizontal stack: logo (left), link row (center), CTA button (right).
5. Mobile variant: hamburger toggles a stack overlay.
6. Use Framer's **Variants**: `Desktop`, `Mobile Closed`, `Mobile Open`.

#### Footer (Component)
Same structure as Webflow footer. Dark bg, 4-column grid on desktop, stacked on mobile.

#### CTAButton (Component)
- Variants: `Primary` (amber filled), `Secondary` (white outline), `Ghost`
- Props: `label`, `link`, `icon` (optional)

#### ServiceCard (Component)
- Props: `image`, `title`, `description`
- Hover state: shadow + image scale

### 4. Home Page Layout

Use **Stack** layouts with these sections:

1. **Hero** — Frame 100vw × 92vh, image background, overlay fill, content stack centered-left
2. **Trust Bar** — Horizontal stack 4 items, dark bg
3. **Services Preview** — 4-card grid using the ServiceCard component
4. **Why Us** — 2-column grid (image + feature list)
5. **Testimonials** — 3-card grid on dark bg
6. **CTA Banner** — Amber gradient section with button row

### 5. Framer Animations (key advantage over Webflow)

Use Framer's built-in **Effects** and **Scroll Effects**:

| Element | Animation |
|---|---|
| Hero H1 | **Appear** → fade + slide up, delay 0ms |
| Hero Subtitle | **Appear** → delay 150ms |
| Hero Buttons | **Appear** → delay 300ms |
| Section Headings | **Appear** on scroll, fade up |
| Service Cards | **Appear** with 100ms stagger |
| Testimonial Cards | **Appear** stagger + subtle scale from 0.96 |
| CTA Section | **Appear** fade up |

For the hero image, add a **Scroll** effect → parallax Y -10% while scrolling.

### 6. Responsive Breakpoints
Framer handles this automatically, but verify:
- **Desktop** (≥1200px): full layouts
- **Tablet** (810px): 2-col grids become 1, font sizes scale down
- **Phone** (390px): single column, hamburger menu, stacked buttons

### 7. Forms & Interactivity
- Use Framer's **Form** component on Contact page
- Fields: Name, Phone, Email, Vehicle, Service (dropdown), Message
- Submit handler: connect to Formspree, Make.com, or Framer's native form submission → email
- Success state: replace form with thank-you message using variants

### 8. CMS (Framer CMS)
Create a CMS collection for **Services**:
- Fields: `title`, `slug`, `image`, `description`, `benefits (list)`, `order`
- Bind ServiceCard component properties to CMS fields
- Duplicate for **Testimonials**

### 9. SEO
- Per-page: Page Settings → SEO
  - Title, Description, OG Image
- Sitemap auto-generated
- Custom domain in Project Settings → Domain

### 10. Publishing
- Preview on `*.framer.website`
- Attach custom domain
- Enable password protection during staging if needed
- Share preview link with client for approval

---

## Shared Best Practices (Both Platforms)

### Image Optimization
- All hero images: 2000px wide, 80% JPG quality
- Service card images: 800px wide
- Always use `object-fit: cover` and specify container dimensions
- Use platform-native image optimization (both Webflow and Framer auto-compress)

### Performance
- Lazy-load below-the-fold images
- Defer third-party scripts (analytics, chat widgets)
- Target Lighthouse score: 90+

### Accessibility
- All images need `alt` text
- Form inputs need labels
- Color contrast: amber-600 on white is AA compliant
- Tab order: navigation → hero CTAs → form fields

### Conversion Optimization Checklist
- [ ] Phone number in header on every page (tel: link)
- [ ] Primary CTA ("Get a Free Estimate") above the fold on every page
- [ ] Testimonials on Home + About
- [ ] Trust signals (5-star badge, review count) visible on Home/About
- [ ] Sticky mobile call button
- [ ] Form is short (6 fields max)
- [ ] Map + address on Contact page
- [ ] Hours displayed prominently

---

**Est. build time:**
- Webflow: 6–10 hours (with CMS setup)
- Framer: 5–8 hours (faster due to built-in animations)
