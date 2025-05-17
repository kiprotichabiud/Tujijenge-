import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Apply = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "",
    message: "",
  });
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setIsLoading(false);
      setSubmitted(true);
      
      // Redirect to home after 3 seconds
      setTimeout(() => {
        navigate("/");
      }, 5000);
    }, 1500); // Simulate network delay
  };

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-center mb-8">Apply for a Program</h1>

        {isLoading ? (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-yellow-500 mb-4"></div>
            <p className="text-gray-700 font-medium">Submitting your application...</p>
          </div>
        ) : submitted ? (
          <div className="text-center">
            <div className="text-green-600 text-xl font-semibold mb-4">
              🎉 Thank you! Your application has been submitted.
            </div>
          
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Form fields remain the same */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Select Program</label>
              <select
                name="program"
                required
                value={formData.program}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="">-- Choose a Program --</option>
                <option value="Tailoring">Tailoring & Fashion Design</option>
                <option value="Hairdressing">Hairdressing & Beauty</option>
                <option value="Computer">Computer Packages</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Message (Optional)</label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-500 text-white py-3 rounded font-bold hover:bg-yellow-600 transition disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Submit Application"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Apply;