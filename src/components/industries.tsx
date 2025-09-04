import React from 'react';

const industries = [
  { name: 'FinTech', icon: 'https://cdn-icons-png.flaticon.com/512/1472/1472622.png' },
  { name: 'Healthcare', icon: 'https://cdn-icons-png.flaticon.com/512/5759/5759421.png' },
  { name: 'Education', icon: 'https://cdn-icons-png.flaticon.com/512/1470/1470408.png' },
  { name: 'Retail', icon: 'https://cdn-icons-png.flaticon.com/512/16326/16326299.png' },
  { name: 'Travel & Tourism', icon: 'https://cdn-icons-png.flaticon.com/512/5333/5333722.png' },
  { name: 'Automotive', icon: 'https://cdn-icons-png.flaticon.com/512/8716/8716800.png' },
  { name: 'Manufacturing', icon: 'https://cdn-icons-png.flaticon.com/512/3772/3772732.png' },
  { name: 'Logistics', icon: 'https://cdn-icons-png.flaticon.com/512/9401/9401961.png' },
  { name: 'Energy & Utilities', icon: 'https://cdn-icons-png.flaticon.com/512/698/698509.png' },
  { name: 'Agriculture', icon: 'https://cdn-icons-png.flaticon.com/512/6007/6007937.png' },
  { name: 'Telecom', icon: 'https://cdn-icons-png.flaticon.com/512/1124/1124729.png' },
  { name: 'Media & Advertising', icon: 'https://cdn-icons-png.flaticon.com/512/6151/6151674.png' },
];

const IndustryGrid = () => {
  return (
    <section
      className="py-16 px-6 bg-cover bg-center bg-no-repeat min-h-screen"
      style={{
        backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_OQy2NZDEnzt7S7M2Vvli2cr8NTkJc0Yfqw&s")',
      }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          Industries We Cater To
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="flex flex-col items-center text-center bg-white bg-opacity-90 p-4 rounded-lg shadow-md"
            >
              <img
                src={industry.icon}
                alt={`${industry.name} icon`}
                className="w-16 h-16 mb-3 object-contain"
                loading="lazy"
              />
              <span className="text-sm font-medium">{industry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
