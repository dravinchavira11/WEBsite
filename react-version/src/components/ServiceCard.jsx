import { Link } from 'react-router-dom';

export default function ServiceCard({ image, title, description }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100">
      <div className="h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">{description}</p>
        <Link
          to="/services"
          className="text-amber-600 font-semibold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all"
        >
          Learn More →
        </Link>
      </div>
    </div>
  );
}
