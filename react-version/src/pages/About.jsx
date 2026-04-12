import PageHero from '../components/PageHero.jsx';
import CTASection from '../components/CTASection.jsx';

const values = [
  { title: 'Craftsmanship', text: "We take pride in every repair. If it's not right, it doesn't leave our shop. Simple as that." },
  { title: 'Honesty', text: "Straight talk, fair estimates, no games. We treat you the way we'd want to be treated." },
  { title: 'Community', text: "We're your neighbors. We live here, work here, and care about the people we serve." },
  { title: 'Reliability', text: "When we say it'll be done, it gets done. On time and on budget — every time." },
];

const stats = [
  { stat: '5.0', label: 'Google Rating' },
  { stat: '100%', label: 'Positive Reviews' },
  { stat: '5/5', label: 'Facebook Rating' },
  { stat: '4+', label: 'Counties Served' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Built on Trust."
        titleAccent="Driven by Craft."
        subtitle="Trav's Body Shop isn't just a business — it's a commitment to doing right by every vehicle, and every customer who walks through our doors."
        image="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=2000&q=80"
      />

      {/* STORY */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1613214049841-028be4cc6ab4?auto=format&fit=crop&w=1200&q=80"
                alt="Our team"
                className="rounded-2xl shadow-2xl w-full h-[560px] object-cover"
              />
              <div className="absolute -bottom-8 -right-8 bg-amber-600 text-white p-8 rounded-2xl shadow-2xl hidden lg:block">
                <div className="text-5xl font-extrabold">5.0★</div>
                <div className="text-amber-100 mt-1">Perfect Google Rating</div>
              </div>
            </div>
            <div>
              <span className="text-amber-600 font-semibold uppercase tracking-widest text-sm">Who We Are</span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mt-3 mb-6">
                A Local Shop with a Reputation We've Earned
              </h2>
              <div className="space-y-5 text-lg text-slate-600 leading-relaxed">
                <p>
                  Trav's Body Shop was founded on a simple belief: people in rural Kansas deserve the same quality
                  auto body work you'd find in any big city — without the big-city prices or the long drive to get it.
                </p>
                <p>
                  Located right off KS-25 in Lakin, we've built our reputation one vehicle at a time. Every repair
                  that leaves our shop has our name on it, and we take that seriously. That's why every single Google
                  review we've ever received is 5 stars.
                </p>
                <p>
                  We know that when your vehicle is damaged, your whole week gets disrupted. That's why we treat every
                  repair with urgency and precision — getting you back on the road fast, without ever compromising on
                  the quality of our work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 font-semibold uppercase tracking-widest text-sm">Our Values</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mt-3 mb-5">What We Stand For</h2>
            <p className="text-lg text-slate-600">Four principles guide every repair we do and every customer we serve.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition">
                <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-5 font-extrabold text-xl">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-600 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STATS */}
      <section className="py-20 lg:py-28 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-500 font-semibold uppercase tracking-widest text-sm">Trusted Across Southwest Kansas</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold mt-3 mb-5">The Numbers Speak for Themselves</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center">
                <div className="text-5xl font-extrabold text-amber-500">{s.stat}</div>
                <div className="text-slate-400 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Experience the Trav's Difference"
        subtitle="Come see why your neighbors keep coming back. We'd be honored to earn your business."
        primaryLabel="Get a Free Estimate"
        secondaryLabel="View Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
