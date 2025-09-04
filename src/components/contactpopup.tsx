import React, { useState } from "react";

const ContactPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        className="fixed bottom-6 right-6 bg-primary hover:bg-primary-dark text-primary-foreground px-6 py-3 rounded-full text-sm font-medium shadow-lg transition-colors duration-200 z-[100]"
        onClick={() => setIsOpen(true)}
      >
        Let's Talk
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 relative">
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            {/* Form Content */}
            <h2 className="text-2xl font-bold mb-2">How We Can Help You?</h2>
            <p className="text-gray-600 mb-6">
              Please fill out the form to help us serve you better.
            </p>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name *" className="border p-2 rounded" />
              <input type="text" placeholder="Last Name *" className="border p-2 rounded" />
              <input type="email" placeholder="Work Email ID *" className="border p-2 rounded col-span-2" />
              <input type="tel" placeholder="Phone Number *" className="border p-2 rounded col-span-2" />
              <select className="border p-2 rounded">
                <option>Country *</option>
                <option>India</option>
                <option>USA</option>
              </select>
              <input type="text" placeholder="Company *" className="border p-2 rounded" />
              <input type="text" placeholder="Job Title *" className="border p-2 rounded col-span-2" />

              <button
                type="submit"
                className="col-span-2 bg-primary text-white py-2 rounded hover:bg-primary-dark"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactPopup;
