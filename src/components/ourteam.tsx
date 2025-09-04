// src/components/OurTeam.tsx
import React from "react";

const OurTeam: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Our Team
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          At <span className="font-semibold text-indigo-600">Alphaleo</span>, our global team of experts excels in{" "}
          <span className="font-medium">AI-driven application development</span>,{" "}
          <span className="font-medium">cloud-native architecture</span>, and{" "}
          <span className="font-medium">advanced analytics</span>, mastering platforms like{" "}
          <span className="font-medium">Salesforce</span>, <span className="font-medium">Databricks</span>, and{" "}
          <span className="font-medium">MuleSoft</span> to deliver tailored solutions that boost engagement by up to{" "}
          <span className="font-semibold text-green-600">35%</span> and reduce time-to-market by{" "}
          <span className="font-semibold text-green-600">25%</span>.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed mt-4">
          Our fun work culture—highlighted by hackathons, team-building adventures, and vibrant innovation hubs—
          sparks creativity and collaboration. By empowering our data scientists and fostering an inclusive,
          dynamic environment with continuous learning, we ensure strong partnerships with you to transform your
          vision into measurable, sustainable outcomes.
        </p>
      </div>
    </section>
  );
};

export default OurTeam;
