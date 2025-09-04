import React from 'react';

const partners = [
  {
    category: "CRM",
    items: ["Salesforce.com", "HubSpot", "Zoho", "Blackthorn", "Docusign"],
  },
  {
    category: "Digital",
    items: ["HCL Software", "Commercetools", "BigCommerce"],
  },
  {
    category: "Data & AI",
    items: ["Jfrog", "Databricks"],
  },
  {
    category: "Integration",
    items: ["Mulesoft", "Celigo", "Snaplogic"],
  },
];

const PartnersGrid = () => {
  return (
    <section
      className="py-16 px-6 bg-cover bg-center bg-no-repeat min-h-screen"
      style={{
        backgroundImage:
          'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_OQy2NZDEnzt7S7M2Vvli2cr8NTkJc0Yfqw&s")',
      }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Our Partners
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.category}
              className="bg-white bg-opacity-90 p-6 rounded-lg shadow-md"
            >
              <h3 className="text-lg font-semibold mb-4 text-center">
                {partner.category}
              </h3>
              <ul className="space-y-2 text-center">
                {partner.items.map((item) => (
                  <li key={item} className="text-sm font-medium text-gray-800">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersGrid;
