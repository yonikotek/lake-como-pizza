export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-pizza-stone min-h-[80vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-pizza.jpg"
          alt="Fresh NYC-style pizza at Lake Como Pizza"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pizza-stone/90 via-pizza-stone/60 to-pizza-stone/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 w-full">
        <div className="max-w-2xl">
          {/* Tagline */}
          <div className="inline-block bg-pizza-amber/20 backdrop-blur-sm border border-pizza-amber/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-pizza-amber font-body text-sm font-medium">
              🗽 NYC-Style Since Day One
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Authentic{' '}
            <span className="text-pizza-amber">NYC-Style Pizza</span>
            <br />
            in{' '}
            <span className="text-pizza-red">Washington Heights</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 font-body max-w-xl mb-8 leading-relaxed">
            Fresh, hand-tossed pizza, classic breakfast favorites, and
            Italian-American comfort food — made with real ingredients and
            served with a smile.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white font-body font-semibold px-8 py-3.5 rounded-full text-lg transition-all duration-200 shadow-xl hover:shadow-2xl hover:shadow-pizza-red/30 hover:scale-[1.02]"
            >
              View Our Menu
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
            <a
              href="tel:+12127400110"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-body font-semibold px-8 py-3.5 rounded-full text-lg border border-white/20 transition-all duration-200 hover:scale-[1.02]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call to Order
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-12 text-white/50">
            <div className="flex items-center gap-2">
              <span className="text-pizza-amber">✓</span>
              <span className="font-body text-sm">Fresh Ingredients</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-pizza-amber">✓</span>
              <span className="font-body text-sm">Family Recipe</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-pizza-amber">✓</span>
              <span className="font-body text-sm">Dine-In & Takeout</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
