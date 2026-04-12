export default function MobileCallButton() {
  return (
    <a
      href="tel:6203557490"
      className="md:hidden fixed bottom-4 right-4 z-50 bg-amber-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
      aria-label="Call Trav's Body Shop"
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
      </svg>
    </a>
  );
}
