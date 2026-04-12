export default function SectionHeading({ eyebrow, title, subtitle, light = false, align = 'center' }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-16`}>
      {eyebrow && (
        <span className={`font-semibold uppercase tracking-widest text-sm ${light ? 'text-amber-500' : 'text-amber-600'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`text-4xl lg:text-5xl font-extrabold mt-3 mb-5 ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>
      )}
    </div>
  );
}
