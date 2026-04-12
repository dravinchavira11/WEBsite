export default function TestimonialCard({ quote, name, location, initial }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
      <div className="text-amber-500 text-xl mb-4">★★★★★</div>
      <p className="text-slate-200 leading-relaxed mb-6">"{quote}"</p>
      <div className="flex items-center gap-3 pt-6 border-t border-slate-700">
        <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center font-bold text-white">
          {initial}
        </div>
        <div>
          <div className="font-semibold text-white">{name}</div>
          <div className="text-slate-400 text-sm">{location}</div>
        </div>
      </div>
    </div>
  );
}
