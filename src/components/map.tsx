import React from 'react';
import './map.css';

const HeroSection = () => {
  return (
    <section className="hero bg-white py-16 px-8 md:px-20 flex flex-col md:flex-row items-center justify-between">
      {/* Left Content */}
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl font-bold text-blue-700">Alphaleo</h1>
        <p className="text-lg text-gray-700 italic">Bringing Ideas to Life since 1995</p>
        <p className="text-gray-600">
          At Alphaleo, we’ve built a legacy of excellence, innovation, and customer satisfaction.
          Our platform, <strong>ExcelStore®</strong>, transforms the delivery ecosystem through a data-driven approach.
        </p>
      </div>

      {/* Right Stats */}
      <div className="md:w-1/2 mt-10 md:mt-0 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <StatBox label="Referral Business" value="95%" />
        <StatBox label="Valued Clients" value="250+" />
        <StatBox label="Committed Employees" value="7200+" />
      </div>
    </section>
  );
};

const StatBox = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-blue-50 p-6 rounded shadow-md">
    <div className="text-3xl font-bold text-blue-600">{value}</div>
    <div className="text-sm text-gray-700 mt-2">{label}</div>
  </div>
);

export default HeroSection;
