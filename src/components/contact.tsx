import React, { useState } from 'react';
import './contact.css';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    jobTitle: '',
    email: '',
    message: '',
    agreePolicy: false,
    subscribe: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const isChecked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: isChecked,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // You can integrate with backend or email service here
  };

  return (
    <div className="flex flex-col md:flex-row bg-white p-6 rounded-lg shadow-md max-w-5xl mx-auto">
      {/* Left side content */}
      <div className="md:w-1/2 mb-6 md:mb-0 pr-6">
        <h2 className="text-3xl font-bold mb-2 text-blue-700">Your purpose, our passion.</h2>
        <p className="text-gray-600 mb-4">
          Connect with us and let's make things happen.
        </p>
        <img
          src="https://www.cybage.com/sites/default/files/2024-08/Lets-Get-Moving.webp"
          alt="Business meeting"
          className="rounded-lg shadow-sm"
        />
      </div>

      {/* Right side form */}
      <form className="md:w-1/2 space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name *"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <select
          name="relationship"
          value={formData.relationship}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        >
          <option value="">Relationship with Alphaleo *</option>
          <option value="Client">Client</option>
          <option value="Partner">Partner</option>
          <option value="Job Seeker">Job Seeker</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title *"
          value={formData.jobTitle}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Work Email *"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <textarea
          name="message"
          placeholder="Message (max 500 characters)"
          value={formData.message}
          onChange={handleChange}
          maxLength={500}
          className="w-full border p-2 rounded h-32 resize-none"
        />

        <div className="flex items-center">
          <input
            type="checkbox"
            name="agreePolicy"
            checked={formData.agreePolicy}
            onChange={handleChange}
            required
            className="mr-2"
          />
          <label className="text-sm">I have read and agree to the Privacy Policy *</label>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
            className="mr-2"
          />
          <label className="text-sm">Subscribe to Alphaleo’s latest thought leadership, blogs and updates</label>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Get in touch
        </button>
      </form>
    </div>
  );
};

export default ContactForm;