export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-pizza-stone text-white">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍕</span>
              <h3 className="font-heading text-xl font-bold">
                Lake Como <span className="text-pizza-amber">Pizza</span>
              </h3>
            </div>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-6">
              Fresh Italian-American comfort food in Washington Heights. NYC-style pizza,
              breakfast classics, and more — made with love since day one.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.google.com/maps/place/2549+Amsterdam+Ave+New+York+NY+10033"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-pizza-red flex items-center justify-center transition-colors duration-200"
                aria-label="Find us on Google Maps"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {['Home', 'Menu', 'About'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase() === 'home' ? 'hero' : link.toLowerCase()}`}
                    className="font-body text-white/60 hover:text-pizza-amber text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://www.lakecomopizza.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/60 hover:text-pizza-amber text-sm transition-colors duration-200"
                >
                  lakecomopizza.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-4 uppercase tracking-wider">
              Hours
            </h4>
            <ul className="space-y-2.5 font-body text-sm">
              <li className="flex justify-between">
                <span className="text-white/60">Mon–Thu</span>
                <span className="text-white/80 font-medium">8:00 AM – 7:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/60">Friday</span>
                <span className="text-white/80 font-medium">9:00 AM – 2:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/60">Saturday</span>
                <span className="text-pizza-red font-medium">Closed</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/60">Sunday</span>
                <span className="text-white/80 font-medium">8:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li>
                <a
                  href="https://www.google.com/maps/place/2549+Amsterdam+Ave+New+York+NY+10033"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-white/60 hover:text-pizza-amber transition-colors duration-200"
                >
                  <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>2549 Amsterdam Ave<br />New York, NY 10033</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+12127400110"
                  className="flex items-center gap-2 text-white/60 hover:text-pizza-amber transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>(212) 740-0110</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:comoeats.ny@gmail.com"
                  className="flex items-center gap-2 text-white/60 hover:text-pizza-amber transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>comoeats.ny@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-body text-white/40 text-xs">
            &copy; {currentYear} Lake Como Pizza. All rights reserved.
          </p>
          <p className="font-body text-white/40 text-xs">
            Made with &#x2764; in Washington Heights
          </p>
        </div>
      </div>
    </footer>
  );
}