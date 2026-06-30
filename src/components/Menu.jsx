import React, { useState } from 'react';

const MENU_DATA = {
  brews: [
    {
      title: 'Espresso Doppio',
      price: '$4.00',
      desc: 'Intense, aromatic, and full-bodied shot extracted from our signature medium-dark house blend.',
      tags: []
    },
    {
      title: 'V60 Pour Over',
      price: '$5.50',
      desc: 'Clean, bright, and floral notes, hand-brewed with seasonal single-origin beans.',
      tags: ['signature']
    },
    {
      title: 'Kyoto Cold Drip',
      price: '$6.00',
      desc: '12-hour slow-dripped Kyoto-style cold brew, served chilled over a single crystal ice sphere.',
      tags: ['new']
    },
    {
      title: 'Cortado',
      price: '$4.50',
      desc: 'Equal parts double espresso and velvety steamed milk, providing a smooth and strong balance.',
      tags: []
    }
  ],
  lattes: [
    {
      title: 'Rose Gold Latte',
      price: '$6.50',
      desc: 'Espresso infused with organic rose water, steamed oat milk, and dusted with edible gold flakes.',
      tags: ['signature']
    },
    {
      title: 'Smoked Maple Latte',
      price: '$6.00',
      desc: 'Double shot espresso combined with organic maple syrup and a hint of applewood smoke.',
      tags: []
    },
    {
      title: 'Activated Charcoal Latte',
      price: '$6.20',
      desc: 'Detoxifying active charcoal, roasted pistachio syrup, and creamy macadamia milk.',
      tags: ['new']
    },
    {
      title: 'Honey Cardamom Flat White',
      price: '$5.80',
      desc: 'Velvety flat white with ground cardamom and raw wild flower honey.',
      tags: []
    }
  ],
  pastries: [
    {
      title: 'Almond Croissant',
      price: '$4.80',
      desc: 'Twice-baked butter croissant filled with house-made sweet almond frangipane.',
      tags: []
    },
    {
      title: 'Pistachio Cardamom Bun',
      price: '$5.00',
      desc: 'Traditional Swedish braided bun baked with ground cardamom seeds and crushed raw pistachios.',
      tags: ['signature']
    },
    {
      title: 'Sourdough Chocolate Cookie',
      price: '$3.50',
      desc: 'Made with organic sourdough starter and 72% Valrhona dark chocolate chunks, topped with sea salt flakes.',
      tags: []
    },
    {
      title: 'Lavender Lemon Tart',
      price: '$5.50',
      desc: 'Crisp shortbread crust, smooth lemon curd, and a delicate glaze of culinary lavender.',
      tags: ['new']
    }
  ],
  savory: [
    {
      title: 'Avocado Heirloom Toast',
      price: '$12.00',
      desc: 'Smashed organic Haas avocado, heirloom cherry tomatoes, crumbled goat cheese, and microgreens on toasted rustic sourdough.',
      tags: []
    },
    {
      title: 'Truffled Wild Mushroom Toast',
      price: '$13.00',
      desc: 'Sautéed forest mushrooms in white truffle oil, melted gruyère cheese on garlic sourdough.',
      tags: ['signature']
    },
    {
      title: 'Lox & Dill Bagel',
      price: '$14.00',
      desc: 'Smoked wild salmon, herb cream cheese, pickled shallots, capers, and fresh dill on a toasted artisan bagel.',
      tags: []
    },
    {
      title: 'Prosciutto Fig Croissant',
      price: '$11.50',
      desc: 'Flaky warm croissant stuffed with aged prosciutto di Parma, sweet fig spread, and baby rocket leaves.',
      tags: ['new']
    }
  ]
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState('brews');

  const categories = [
    { id: 'brews', name: 'Brews & Espresso' },
    { id: 'lattes', name: 'Specialty Lattes' },
    { id: 'pastries', name: 'House Pastries' },
    { id: 'savory', name: 'Savory Plates' }
  ];

  return (
    <section id="menu" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="bg-glow" style={{ top: '30%', right: '10%' }}></div>
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-subtitle">Exquisite Selection</span>
          <h2 className="section-title">The Culinary Menu</h2>
          <p className="section-desc">
            Explore our curated menu of artisanal drinks and light plates, hand-crafted daily with pure organic ingredients.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="menu-tabs reveal delay-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`menu-tab ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic Menu Grid */}
        <div className="menu-grid reveal-scale delay-2">
          {MENU_DATA[activeTab].map((item, index) => (
            <div key={index} className="menu-item">
              <div className="menu-item-header">
                <h4 className="menu-item-title">
                  {item.title}
                  {item.tags.includes('signature') && (
                    <span className="menu-tag tag-signature">Signature</span>
                  )}
                  {item.tags.includes('new') && (
                    <span className="menu-tag tag-new">New</span>
                  )}
                </h4>
                <div className="menu-item-leader"></div>
                <span className="menu-item-price">{item.price}</span>
              </div>
              <p className="menu-item-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
