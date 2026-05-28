export default function About() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Locally Sourced',
      desc: 'We use the freshest ingredients from local markets right here in Washington Heights.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      title: 'Hand-Tossed Dough',
      desc: 'Every pizza starts with dough that\'s made fresh daily and hand-tossed to perfection.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
        </svg>
      ),
      title: 'Family Tradition',
      desc: 'Our recipes have been passed down through generations, bringing authentic Italian flavors to NYC.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-pizza-stone mb-4">
            Where Every Meal Feels Like{' '}
            <span className="text-pizza-amber">Home</span>
          </h2>
          <p className="text-lg text-pizza-stone/70 font-body max-w-2xl mx-auto">
            Located on Amsterdam Ave in the heart of Washington Heights, Lake Como Pizza serves
            the neighborhood with hand-crafted pizza, hearty breakfasts, and Italian-American
            classics — all made from scratch with love.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group text-center p-8 rounded-2xl bg-pizza-cream border border-pizza-stone/5 hover:border-pizza-amber/20 transition-all duration-300 hover:shadow-xl"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pizza-red/10 text-pizza-red mb-5 group-hover:bg-pizza-red group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="font-heading text-xl font-bold text-pizza-stone mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-pizza-stone/70 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}