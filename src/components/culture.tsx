import React from 'react';

const cultureItems = [
  {
    title: 'Work-Life Balance',
    image: 'https://imageio.forbes.com/specials-images/imageserve/646b09c56ffa41bec1a2e237/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds', 
    alt: 'Balanced stones symbolizing harmony',
  },
  {
    title: 'Customer-Centricity',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692',
    alt: 'Wooden figures in a circle with a hand around them',
  },
  {
    title: 'Responsible Business',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
    alt: 'Hands holding a globe',
  },
];

const CultureInMotion = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Culture in Motion</h2>
        <p className="text-lg text-gray-600">
          Nurturing People, Shaping Values. At Alphaleo, we put people first, embrace change and act with integrity to create a culture of excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cultureItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-full h-64 overflow-hidden rounded-lg shadow-md mb-4">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold text-indigo-700">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CultureInMotion;
