import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import CTASection from '../components/CTASection.jsx';

const services = [
  {
    number: '01',
    title: 'Collision Repair',
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1200&q=80',
    description:
      "Whether you've been in a minor fender bender or a major collision, our team has the expertise and equipment to restore your vehicle to its pre-accident condition. We work with all insurance companies and handle the process from start to finish — so you can focus on getting back to your life.",
    benefits: [
      'Frame straightening & structural repair',
      'Expert paint matching & refinishing',
      'Dent repair & panel replacement',
      'Insurance claim assistance',
      'Factory-quality restoration',
    ],
  },
  {
    number: '02',
    title: 'Suspension & Steering',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80',
    description:
      "Kansas roads can be tough on your vehicle's suspension and steering. If you're noticing uneven tire wear, pulling to one side, or a rough ride, our technicians will diagnose the issue and get your vehicle handling like new. We service shocks, struts, tie rods, ball joints, and complete steering systems.",
    benefits: [
      'Shock & strut replacement',
      'Tie rods & ball joints',
      'Steering system diagnostics',
      'Smoother ride & better handling',
      'Extended tire life',
    ],
  },
  {
    number: '03',
    title: 'Brake Services',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=80',
    description:
      "Your brakes are the most critical safety system on your vehicle. From routine pad replacements to complete brake system overhauls, we ensure your stopping power is always at its best. Don't wait for that grinding sound — regular brake inspections can prevent costly repairs and keep your family safe.",
    benefits: [
      'Brake pad & rotor replacement',
      'Brake line inspection & repair',
      'Brake fluid service',
      'ABS diagnostics',
      'Free brake inspections with service',
    ],
  },
  {
    number: '04',
    title: 'Tire Sales & Service',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
    description:
      "The right tires make all the difference in handling, fuel efficiency, and safety. We carry quality tire brands at competitive prices and help you choose the best option for your vehicle, driving habits, and Kansas weather. From all-season to heavy-duty truck tires, we've got you covered.",
    benefits: [
      'Quality brand-name tires',
      'Competitive, honest pricing',
      'Expert mounting & balancing',
      'All-season & seasonal recommendations',
      'Heavy-duty truck & farm vehicle tires',
    ],
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Expert Auto Body"
        titleAccent="& Mechanical Services"
        subtitle="From collision repair to tire sales, Trav's Body Shop provides comprehensive automotive services with the quality and care your vehicle deserves."
        image="https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=2000&q=80"
      />

      {services.map((s, i) => (
        <section key={s.number} className={`py-20 lg:py-28 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <img src={s.image} alt={s.title} className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" />
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                  Service {s.number}
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5">{s.title}</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">{s.description}</p>
                <ul className="space-y-3 mb-8">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="text-amber-600 font-bold mt-1">✓</span>
                      <span className="text-slate-700">{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-7 py-3.5 rounded-lg font-semibold transition shadow-lg"
                >
                  Request an Estimate →
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTASection
        title="Not Sure What Your Vehicle Needs?"
        subtitle="Give us a call or stop by — we'll take a look and give you an honest assessment. No pressure, no games."
      />
    </>
  );
}
