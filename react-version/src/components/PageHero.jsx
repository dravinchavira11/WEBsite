export default function PageHero({ eyebrow, title, titleAccent, subtitle, image }) {
  return (
    <section className="relative min-h-[60vh] flex items-center pt-20">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="max-w-3xl">
          {eyebrow && (
            <span className="text-amber-500 font-semibold uppercase tracking-widest text-sm">{eyebrow}</span>
          )}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mt-4 mb-6">
            {title}
            {titleAccent && (
              <>
                <br />
                <span className="text-amber-500">{titleAccent}</span>
              </>
            )}
          </h1>
          <p className="text-xl text-slate-200 leading-relaxed max-w-2xl">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
