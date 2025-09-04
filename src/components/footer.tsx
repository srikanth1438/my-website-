import React from 'react';

const FooterSection: React.FC = () => {
  return (
    <div className="bg-gray-100 text-gray-800">

      {/* Footer Navigation */}
      <footer className="bg-blue-900 text-white pt-10 pb-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-6 text-sm">
          {/* Social Media */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold mb-2">Follow Us</h4>
            <div className="flex gap-3 text-xl">
              <a href="#" aria-label="LinkedIn">🔗</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="YouTube">📺</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-2">Services</h4>
            <ul className="space-y-1">
              <li>Digital Product Engineering</li>
              <li>Technology Solutions</li>
              <li>Artificial Intelligence</li>
              <li>Digital Transformation</li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold mb-2">Industries</h4>
            <ul className="space-y-1">
              <li>Media & Advertising</li>
              <li>Software & Hi-Tech</li>
              <li>Travel & Hospitality</li>
              <li>Retail</li>
              <li>Supply Chain & Logistics</li>
            </ul>
          </div>

          {/* Differentiators */}
          <div>
            <h4 className="font-semibold mb-2">Differentiators</h4>
            <ul className="space-y-1">
              <li>ExcelStore®</li>
              <li>Product Innovation Engineering (Pie)</li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4 className="font-semibold mb-2">About Us</h4>
            <ul className="space-y-1">
              <li>Company Overview</li>
              <li>Our Partners</li>
              <li>Responsible Business</li>
              <li>Newsroom</li>
              <li>Awards and Recognitions</li>
            </ul>
          </div>

          {/* Careers & Contact */}
          <div>
            <h4 className="font-semibold mb-2">Careers & Contact</h4>
            <ul className="space-y-1">
              <li>Careers</li>
              <li>Global Presence</li>
              <li>India</li>
              <li>USA</li>
              <li>Australia</li>
              <li>UK</li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-10 text-center">
          <p className="text-sm mb-2">
            Stay informed with the latest insights from our LinkedIn Newsletter
          </p>
          <button className="bg-white text-blue-900 px-4 py-2 rounded hover:bg-gray-200 transition">
            Subscribe
          </button>
        </div>

        {/* Company Info */}
        <div className="mt-10 border-t border-blue-700 pt-6 text-center text-xs text-blue-200">
          <div className="mb-2 flex flex-col md:flex-row items-center justify-center gap-4">
            <img
              src="https://via.placeholder.com/100x30?text=CYBAGE+30+Years"
              alt="Cybage Logo"
              className="h-8"
            />
            <span>©2023 Cybage Software Pvt. Ltd. All Rights Reserved.</span>
          </div>
          <p className="mb-2">Contact: <a href="mailto:whistleblower@cybage.com" className="underline">whistleblower@cybage.com</a></p>
          <div className="flex flex-wrap justify-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              🇮🇳 <span>India: +91-20-6680-1700</span>
            </div>
            <div className="flex items-center gap-2">
              🇺🇸 <span>USA: +1-949-232-0388</span>
            </div>
            <div className="flex items-center gap-2">
              🇬🇧 <span>UK: +44-7377-681-782</span>
            </div>
            <div className="flex items-center gap-2">
              🇨🇦 <span>Canada: +1-647-256-2400</span>
            </div>
          </div>
          <p className="mt-4">
            <a href="#" className="underline">Privacy Policy</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default FooterSection;