import React from 'react';

const categories = [
  {
    title: 'Cloud',
    logos: [
      'https://cdn.iconscout.com/icon/free/png-512/google-cloud-2038785-1721675.png',
      'https://cdn.iconscout.com/icon/free/png-512/microsoft-azure-3628645-3030173.png',
      'https://cdn.iconscout.com/icon/free/png-512/aws-1869025-1583149.png',
      'https://cdn.iconscout.com/icon/free/png-512/oracle-226049.png',
    ],
  },
  {
    title: 'Sales and Services',
    logos: [
      'https://cdn.iconscout.com/icon/free/png-512/salesforce-226064.png',
      'https://cdn.iconscout.com/icon/free/png-512/servicenow-226062.png',
    ],
  },
  {
    title: 'WMS',
    logos: [
      'https://cdn-icons-png.flaticon.com/512/5968/5968705.png',
    ],
  },
  {
    title: 'RPA',
    logos: [
      'https://cdn.iconscout.com/icon/free/png-512/automation-anywhere-226047.png',
      'https://cdn.iconscout.com/icon/free/png-512/microsoft-power-automate-3628646-3030174.png',
      'https://cdn.iconscout.com/icon/free/png-512/uipath-226048.png',
    ],
  },
  {
    title: 'Enterprise Content Management',
    logos: [
      'https://cdn.iconscout.com/icon/free/png-512/microsoft-226057.png',
      'https://cdn.iconscout.com/icon/free/png-512/drupal-226051.png',
      'https://cdn.iconscout.com/icon/free/png-512/sitecore-226052.png',
    ],
  },
];

const TechnologyPartners = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://s44650.pcdn.co/wp-content/uploads/2024/09/largest-companies-2025-3-scaled.jpg')",
      }}
    >
      {/* Fully white card */}
      <div className="bg-white rounded-xl shadow-2xl p-10 max-w-5xl w-full mx-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Moving Forward, with You
        </h2>

        <div className="space-y-8">
          {categories.map((category, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold text-indigo-700 mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-4">
                {category.logos.map((logo, i) => (
                  <div
                    key={i}
                    className="w-14 h-14 bg-white rounded-lg shadow-sm flex items-center justify-center p-2 hover:scale-105 transition-transform"
                  >
                    <img
                      src={logo}
                      alt={`${category.title} logo ${i + 1}`}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 text-center">
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition">
            View All
          </button>
        </div>
      </div>
    </section>
  );
};

export default TechnologyPartners;