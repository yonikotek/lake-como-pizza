import { useState } from 'react';

const menuData = {
  pizza: {
    title: 'Pizza',
    icon: '🍕',
    items: [
      { name: 'Regular Slice', price: '$3.75' },
      { name: 'Regular Pie', price: '$24.00' },
      { name: 'Topping Slice', price: '$3.75–$5.00' },
      { name: 'Sicilian Slice', price: '$4.50' },
      { name: 'Gluten Free Personal Pie', price: '$13.75' },
      { name: 'Personal – Mediterranean', price: '$9.99–$12.00' },
      { name: 'Cheese Supreme', price: '$9.99' },
      { name: 'Calzone / Cheese Pretzel', price: '$8.50' },
      { name: 'Pizza Roll', price: '$4.75–$5.25' },
    ],
  },
  breakfast: {
    title: 'Breakfast',
    icon: '🥯',
    items: [
      { name: 'Bagel Lox / Hash Brown Special', price: '$8.50' },
      { name: 'Bagel Egg & Cheese', price: '$5.25–$6.25' },
      { name: 'Bagel & Eggs / Eggs Only', price: '$4.75–$6.25' },
      { name: 'French Toast', price: '$4.00–$5.49' },
      { name: 'Plain Bagel', price: '$1.75' },
      { name: 'Butter Bagel', price: '$2.75' },
      { name: 'Bagel w/ Cream Cheese', price: '$3.75–$4.00' },
      { name: 'Hash Browns / Muffins', price: 'From $3.50' },
      { name: 'Danish Selection', price: '$3.75–$4.25' },
    ],
  },
  sandwiches: {
    title: 'Sandwiches & Salads',
    icon: '🥪',
    items: [
      { name: 'Tuna Wrap', price: '$9.00–$10.00' },
      { name: 'Bagel Tuna Sandwich', price: '$8.50' },
      { name: 'Greek Salad', price: '$11.00' },
      { name: 'Caesar Salad', price: '$10.50' },
      { name: 'Garden Salad', price: '$9.75' },
    ],
  },
  sides: {
    title: 'Sides & Drinks',
    icon: '🥤',
    items: [
      { name: 'Pasta / Chili Mac & Cheese', price: '$8.50' },
      { name: 'Nachos', price: '$5.50–$7.00' },
      { name: 'Fries', price: '$4.75–$7.75' },
      { name: 'Soup', price: '$6.50' },
      { name: 'Chili', price: '$6.75' },
      { name: 'Garlic Knots (5 Pack)', price: '$3.00' },
      { name: 'Cornbread Crisps', price: '$1.00' },
      { name: '20oz Bottle / Snapple', price: '$3.00–$3.50' },
      { name: 'Soda (Can)', price: '$1.75–$2.00' },
      { name: 'Nesquik', price: '$3.25' },
      { name: 'Water', price: '$1.75' },
    ],
  },
  desserts: {
    title: 'Desserts',
    icon: '🍪',
    items: [
      { name: 'Churro (5 Pack)', price: '$9.49' },
      { name: 'Cookie', price: '$2.75' },
      { name: 'Danish Selection', price: '$3.75–$4.25' },
    ],
  },
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState('pizza');

  return (
    <section id="menu" className="py-20 px-4 bg-pizza-cream">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-pizza-stone mb-3">
            Our Menu
          </h2>
          <p className="text-lg text-pizza-stone/70 font-body max-w-xl mx-auto">
            Fresh ingredients. Classic recipes. Made to order.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {Object.entries(menuData).map(([key, section]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-5 py-2.5 rounded-full font-body font-medium text-sm transition-all duration-200 ${
                activeTab === key
                  ? 'bg-pizza-red text-white shadow-lg shadow-pizza-red/30'
                  : 'bg-white text-pizza-stone/70 hover:bg-pizza-red/10 hover:text-pizza-red border border-pizza-stone/10'
              }`}
            >
              <span className="mr-1.5">{section.icon}</span>
              {section.title}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
          {menuData[activeTab].items.map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl px-6 py-4 flex justify-between items-center border border-pizza-stone/5 hover:border-pizza-amber/30 hover:shadow-lg hover:shadow-pizza-amber/5 transition-all duration-200"
            >
              <span className="font-body text-pizza-stone font-medium">
                {item.name}
              </span>
              <span className="font-body text-pizza-red font-semibold text-lg ml-4 whitespace-nowrap">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}