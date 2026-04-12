import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-xl tracking-tight">
          <span className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center text-white font-black text-lg">T</span>
          TRAV'S BODY SHOP
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-slate-200 font-medium">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'text-amber-500' : 'hover:text-amber-500 transition'
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a
          href="tel:6203557490"
          className="hidden md:inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-lg font-semibold transition shadow-lg"
        >
          (620) 355-7490
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <ul className="px-4 py-4 space-y-3 text-slate-200 font-medium">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className="block py-2">
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href="tel:6203557490" className="block py-3 bg-amber-600 text-white rounded-lg text-center">
                Call (620) 355-7490
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
