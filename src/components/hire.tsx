import React from 'react';

const JoinOurTeam = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div className="relative">
          <img
            src="https://i.pinimg.com/736x/7f/5d/85/7f5d858e53d7ae90243447ebd37cd7e5.jpg" // Replace with your actual image path
            alt="Woman with binoculars"
            className="w-full h-auto rounded-lg shadow-md"
          />
          <div className="absolute bottom-6 left-6 bg-blue-600 text-white px-6 py-4 rounded-lg shadow-lg">
            <p className="text-3xl font-bold">7k +</p>
            <p className="text-lg font-medium">Team</p>
          </div>
        </div>

        {/* Right Side */}
        <div>
          <p className="text-sm text-gray-500 mb-2">We are Hiring!</p>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Be a Part of Our Team</h2>
          <h3 className="text-lg text-gray-600 font-semibold mb-4">Ready to Move Forward?</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Whether it’s engineering, consulting, sales and marketing or anything else, apply your skills and be a part of the environment that supports you every step of the way. All we want—is for you to have a fulfilling and rewarding experience with us.
          </p>
          {/*<button className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition">
            Explore More →
          </button>*/}
        </div>
      </div>
    </section>
  );
};

export default JoinOurTeam;