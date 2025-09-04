import React from 'react';

const Differentiators = () => {
  return (
    <section className="bg-gray-100 py-16 px-6 md:px-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Creating Roadmaps for Moving Forward
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Alphaleo goes beyond intuition. We make informed decisions, leverage deep industry knowledge to craft bespoke solutions and optimize your business performance.
          </p>

          {/* Differentiator Cards */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">ExcelShore®</h3>
              <p className="text-gray-600">
                Experience the power of data-driven insights for tangible results with ExcelShore®.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Product Intensive Engineering (PIE)</h3>
              <p className="text-gray-600">
                Meet PIE—our design thinking approach with automation at its core to address your software development challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img
            src="https://static-cse.canva.com/blob/1610791/01_MarketingRoadmapPlanningWhiteboardinBlackandWhiteCobaltPinkWorkplaceGradientsStyle4x.png"
            alt="Roadmap visual"
            className="w-full max-w-md rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Differentiators;