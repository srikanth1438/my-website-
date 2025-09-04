// ServicesSection.tsx
import React from 'react';

const services = [
  {
    title: 'Digital Product Engineering',
    description: 'Bringing products to life through a comprehensive suite of engineering services.',
    link: '#',
  },
  {
    title: 'Technology Solutions',
    description: 'Transformative solutions to meet the dynamic needs of industries worldwide.',
    link: '#',
  },
  {
    title: 'Artificial Intelligence',
    description: 'Unlock competitive edge through AI, no matter your stage in the journey.',
    link: '#',
  },
  {
    title: 'Platform & Integrations',
    description: 'Enhance productivity and scalability with tailored integration services.',
    link: '#',
  },
  {
    title: 'Digital Transformation',
    description: 'Adapt to the evolving digital landscape and transform operations.',
    link: '#',
  },
  {
    title: 'Support Services',
    description: 'Remote Infrastructure Management and support to keep business running smoothly.',
    link: '#',
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-gray-50 py-16 px-8 md:px-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-blue-700">Our Services</h2>
        <p className="text-gray-600 mt-2 italic">Agile, Innovative, and Always Moving Forward</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{service.title}</h3>
            <p className="text-gray-700 mb-4">{service.description}</p>
            {/*<a href={service.link} className="text-blue-500 font-medium hover:underline">
              Know More →
            </a>*/}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;