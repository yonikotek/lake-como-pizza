export default function Header() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-pizza-stone/5 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="https://www.lakecomopizza.com"
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl">🍕</span>
          <div className="text-left">
            <div className="font-heading text-xl font-bold text-pizza-red leading-tight">
              Lake Como <span className="text-pizza-amber">Pizza</span>
            </div>
            <p className="text-[10px] font-body text-pizza-stone/50 tracking-wider uppercase">
              lakecomopizza.com
            </p>
          </div>
        </a>

        {/* Nav Links */}
        <nav className="flex items-center gap-1">
          <NavLink onClick={() => scrollTo('hero')}>Home</NavLink>
          <NavLink onClick={() => scrollTo('menu')}>Menu</NavLink>
          <a
            href="tel:+12127400110"
            className="ml-2 bg-pizza-red hover:bg-pizza-red-dark text-white font-body font-semibold text-sm px-4 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-pizza-red/30"
          >
            (212) 740-0110
          </a>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="font-body text-sm font-medium text-pizza-stone/70 hover:text-pizza-red px-3 py-2 rounded-lg transition-colors duration-200 hidden sm:block"
    >
      {children}
    </button>
  );
}
