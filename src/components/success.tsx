import React from 'react';

const successStories = [
  {
    title: 'We Accelerated Software Development by 12% and Significantly Increased Efficiency',
    description: 'GitHub Copilot Integration for UK’s Largest Software Development Firm',
    categories: 'FinTech, Technology Solutions',
    link: '#',
  },
  {
    title: 'We Doubled Partner Onboarding Speed and Cut Production Cycles by 40%',
    description: 'Tailored Integrations and Advanced Solutions for a Leading Cloud-based Supply Chain Services Provider',
    categories: 'Supply Chain and Logistics, Technology Solutions',
    link: '#',
  },
  {
    title: 'We Built an AWS-based Mobile App with Gamification to Boost Engagement',
    description: 'For a U.S. Market Research Firm',
    categories: 'Media & Advertising, AWS, Cloud',
    link: '#',
  },
];

const SuccessStories = () => {
  return (
    <section className="bg-white py-12 px-6 md:px-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Success Stories</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {successStories.map((story, index) => (
          <div key={index} className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">{story.title}</h3>
            <p className="text-gray-600 mb-2">{story.description}</p>
            <p className="text-sm text-gray-500 mb-4">Categories: {story.categories}</p>
            {/*<a href={story.link} className="text-blue-600 font-medium hover:underline">
              Read Full Story
            </a>*/}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;