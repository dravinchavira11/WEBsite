import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import CTASection from '../components/CTASection.jsx';

const services = [
  {
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=800&q=80',
    title: 'Collision Repair',
    description: 'From minor dents to major frame damage, we restore your vehicle to factory condition.',
  },
  {
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
    title: 'Suspension & Steering',
    description: 'Rough roads take a toll. We keep your ride smooth and your steering precise.',
  },
  {
    image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=800&q=80',
    title: 'Brake Services',
    description: 'Your safety is non-negotiable. Expert brake inspection, repair, and replacement.',
  },
  {
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
    title: 'Tire Sales',
    description: "Quality tires at honest prices. We'll help you find the perfect fit for your vehicle.",
  },
];

const testimonials = [
  {
    quote: "The people who run Trav's are genuinely awesome to work with. They treated my truck like it was their own and had it back to me looking brand new.",
    name: 'Marcus R.',
    location: 'Lakin, KS',
    initial: 'M',
  },
  {
    quote: "Quality work and a friendly staff that actually cares. I've taken three vehicles here and would never go anywhere else. Straight-up honest people.",
    name: 'Jenna T.',
    location: 'Kearny County',
    initial: 'J',
  },
  {
    quote: "I needed fast service at a fair price and that's exactly what I got. Highly recommend Trav's to anyone in western Kansas who needs body work done right.",
    name: 'Dale K.',
    location: 'Garden City, KS',
    initial: 'D',
  },
];

const whyPoints = [
  { icon: '★', title: 'Perfect 5-Star Rating', text: "Every customer review gives us 5 stars. That's not luck — it's how we do business." },
  { icon: '$', title: 'Honest, Upfront Pricing', text: 'No surprises. No hidden fees. We quote it fair and stand behind our work.' },
  { icon: '⚡', title: 'Fast Turnaround', text: 'We know you need your vehicle. We work efficiently without cutting corners.' },
  { icon: '🔧', title: 'Full-Service Shop', text: 'Collision, suspension, steering, brakes, tires — one shop, one team you trust.' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1632823471565-1ecdf5c6da77?auto=format&fit=crop&w=2000&q=80"
            alt="Auto body shop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-600/20 border border-amber-500/40 rounded-full px-4 py-1.5 mb-6">
              <span className="text-amber-400">★★★★★</span>
              <span className="text-amber-200 text-sm font-semibold">Perfect 5.0 Google Rating</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
              Collision Repair
              <br />
              <span className="text-amber-500">Done Right.</span> Every Time.
            </h1>
            <p className="text-xl text-slate-200 leading-relaxed mb-10 max-w-2xl">
              Trav's Body Shop has served southwest Kansas with expert collision repair, suspension work, and brake services — backed by a perfect 5-star reputation and honest, neighborly service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-2xl transition"
              >
                Get a Free Estimate →
              </Link>
              <a
                href="tel:6203557490"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg transition"
              >
                Call (620) 355-7490
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-slate-900 py-8 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { stat: '5.0★', label: 'Google Rating' },
            { stat: '100%', label: 'Customer Satisfaction' },
            { stat: '4', label: 'Core Services' },
            { stat: 'SW KS', label: 'Proudly Serving' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-amber-500">{s.stat}</div>
              <div className="text-slate-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Everything Your Vehicle Needs, Under One Roof"
            subtitle="From fender benders to brake jobs, we handle it all with the same care and craftsmanship that earned us a perfect 5-star rating."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <img
              src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80"
              alt="Mechanic at work"
              className="rounded-2xl shadow-2xl w-full h-[540px] object-cover"
            />
            <div>
              <span className="text-amber-600 font-semibold uppercase tracking-widest text-sm">Why Choose Us</span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mt-3 mb-6">
                Why Kearny County Trusts Trav's
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                We're not the biggest body shop in Kansas. We're just the one our neighbors trust — and the numbers prove it.
              </p>
              <div className="space-y-6">
                {whyPoints.map((p) => (
                  <div key={p.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center font-bold">
                      {p.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{p.title}</h4>
                      <p className="text-slate-600">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Our Customers Say"
            title="Words From Our Neighbors"
            subtitle="Don't take our word for it. Here's what real customers across Kearny County have to say."
            light
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
