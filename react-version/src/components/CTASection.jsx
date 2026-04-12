import { Link } from 'react-router-dom';

export default function CTASection({
  title = 'Ready to Get Your Vehicle Back to Perfect?',
  subtitle = "Whether it's collision damage, worn brakes, or a suspension issue — we've got you covered. Get your free estimate today.",
  primaryLabel = 'Get a Free Estimate',
  primaryTo = '/contact',
  secondaryLabel = 'Call (620) 355-7490',
  secondaryHref = 'tel:6203557490',
}) {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-amber-600 to-amber-700 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-extrabold mb-5">{title}</h2>
        <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={primaryTo}
            className="inline-flex items-center justify-center gap-2 bg-white text-amber-700 hover:bg-slate-100 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg transition"
          >
            {primaryLabel}
          </Link>
          <a
            href={secondaryHref}
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-amber-700 px-8 py-4 rounded-lg font-semibold text-lg transition"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
