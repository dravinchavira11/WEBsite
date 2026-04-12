import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', vehicle: '', service: '', message: '' });
    }, 4000);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Get Your"
        titleAccent="Vehicle Taken Care Of"
        subtitle="Stop by, call, or send us a message. We're here to help with whatever your vehicle needs — and we'll always give you an honest answer."
        image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2000&q=80"
      />

      {/* CONTACT CARDS */}
      <section className="py-20 lg:py-24 bg-slate-50 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <InfoCard title="Visit Our Shop" iconPath="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z">
              <p>1575 KS-25<br />Lakin, KS 67860</p>
              <a
                href="https://maps.google.com/?q=1575+KS-25,+Lakin,+KS+67860"
                target="_blank"
                rel="noreferrer"
                className="text-amber-600 font-semibold text-sm mt-3 inline-block hover:underline"
              >
                Get Directions →
              </a>
            </InfoCard>
            <InfoCard title="Call Us">
              <p>Quick answers, honest quotes</p>
              <a href="tel:6203557490" className="text-amber-600 font-semibold text-sm mt-3 inline-block hover:underline">
                (620) 355-7490
              </a>
            </InfoCard>
            <InfoCard title="Shop Hours" iconPath="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z">
              <p>Mon – Fri: 8am – 5pm<br />Sat – Sun: Closed</p>
            </InfoCard>
          </div>
        </div>
      </section>

      {/* FORM + MAP */}
      <section className="pb-20 lg:pb-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* FORM */}
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-xl border border-slate-100">
              <span className="text-amber-600 font-semibold uppercase tracking-widest text-sm">Request a Quote</span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-3">Get a Free Estimate</h2>
              <p className="text-slate-600 mb-8">
                Fill out the form below and we'll get back to you within one business day with an honest estimate.
              </p>
              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-6">
                  Thanks! We've received your request and will be in touch shortly.
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full Name *" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
                  <Field label="Phone *" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="(620) 555-0123" required />
                </div>
                <Field label="Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
                <Field label="Vehicle (Year / Make / Model)" name="vehicle" value={formData.vehicle} onChange={handleChange} placeholder="2019 Ford F-150" />
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Service Needed *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-600 focus:ring-2 focus:ring-amber-200 outline-none transition bg-white"
                  >
                    <option value="">Select a service...</option>
                    <option>Collision Repair</option>
                    <option>Suspension & Steering</option>
                    <option>Brake Services</option>
                    <option>Tire Sales & Service</option>
                    <option>Not Sure — Please Advise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Tell Us About Your Vehicle</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe the damage or issue..."
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-600 focus:ring-2 focus:ring-amber-200 outline-none transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-lg font-semibold text-lg shadow-lg transition"
                >
                  Send My Request →
                </button>
                <p className="text-xs text-slate-500 text-center">
                  We'll never share your information. Expect a response within one business day.
                </p>
              </form>
            </div>

            {/* MAP + LOCATION */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-100 h-[400px]">
                <iframe
                  title="Map to Trav's Body Shop"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.6!2d-101.2555!3d37.9375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDU2JzE1LjAiTiAxMDHCsDE1JzE5LjgiVw!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="bg-slate-900 text-white rounded-2xl p-8">
                <h3 className="text-2xl font-extrabold mb-3">Conveniently on KS-25</h3>
                <p className="text-slate-300 mb-6">
                  Located right on KS-25 in Lakin, we're an easy drive from Garden City, Deerfield, Ulysses, and all of Kearny County. Drop by anytime during shop hours — we're always happy to take a look at your vehicle.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-700">
                  <div>
                    <div className="text-amber-500 font-bold">Address</div>
                    <div className="text-slate-300 text-sm mt-1">
                      1575 KS-25<br />Lakin, KS 67860
                    </div>
                  </div>
                  <div>
                    <div className="text-amber-500 font-bold">Phone</div>
                    <a href="tel:6203557490" className="text-slate-300 text-sm mt-1 block hover:text-white">
                      (620) 355-7490
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = 'text', value, onChange, placeholder, required }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-600 focus:ring-2 focus:ring-amber-200 outline-none transition"
      />
    </div>
  );
}

function InfoCard({ title, children, iconPath }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 text-center">
      <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mx-auto mb-4">
        {iconPath ? (
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
          </svg>
        ) : (
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        )}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <div className="text-slate-600">{children}</div>
    </div>
  );
}
