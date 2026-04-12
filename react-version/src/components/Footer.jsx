import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-xl tracking-tight mb-4">
              <span className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center text-white font-black text-lg">T</span>
              TRAV'S BODY SHOP
            </Link>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Southwest Kansas' most trusted collision repair and auto service shop. Honest work, fair prices, and a perfect 5-star reputation.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <span className="text-amber-500">★★★★★</span>
              <span className="text-slate-400 text-sm">5.0 Rating on Google</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-amber-500 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition">About</Link></li>
              <li><Link to="/services" className="hover:text-amber-500 transition">Services</Link></li>
              <li><Link to="/contact" className="hover:text-amber-500 transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Visit Us</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>1575 KS-25</li>
              <li>Lakin, KS 67860</li>
              <li><a href="tel:6203557490" className="hover:text-amber-500 transition">(620) 355-7490</a></li>
              <li className="pt-2">Mon – Fri: 8am – 5pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 Trav's Body Shop. All rights reserved.</p>
          <p>Proudly serving Kearny County & southwest Kansas.</p>
        </div>
      </div>
    </footer>
  );
}
