import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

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
  const [error, setError] = useState(null);

  // API URL - make sure this matches your backend
  const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || "https://authentication-0wl9.onrender.com";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setError("Full name is required");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!formData.phone.trim()) {
      setError("Phone number is required");
      return false;
    }
    if (!/^[0-9\-\+\s]{9,15}$/.test(formData.phone.trim())) {
      setError("Please enter a valid phone number");
      return false;
    }
    if (!formData.program) {
      setError("Please select a program");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      console.log("Submitting to:", `${API_BASE_URL}/api/applications`);
      console.log("Form data:", formData);

      const response = await axios.post(
        `${API_BASE_URL}/api/applications`,
        {
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          program: formData.program,
          message: formData.message.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000, // 10 seconds timeout
        }
      );

      console.log("Response:", response);

      if (response.status === 201) {
        console.log("Application submitted successfully:", response.data);
        setSubmitted(true);
        // Reset form
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          program: "",
          message: "",
        });
        setTimeout(() => navigate("/"), 5000);
      }
    } catch (err) {
      console.error("Submission error:", err);
      
      if (err.code === 'ECONNABORTED') {
        setError("Request timeout. Please check your connection and try again.");
      } else if (err.response) {
        // Server responded with error status
        console.error("Error response:", err.response);
        const errorMessage = err.response.data?.message || 
                           `Server error: ${err.response.status} ${err.response.statusText}`;
        setError(errorMessage);
      } else if (err.request) {
        // Request was made but no response
        console.error("No response received:", err.request);
        setError("No response from server. Please check if the server is running.");
      } else {
        // Something else happened
        console.error("Error:", err.message);
        setError(`Request failed: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Test server connection
  const testConnection = async () => {
    try {
      console.log("Testing connection to:", API_BASE_URL);
      const response = await axios.get(`${API_BASE_URL}/`, { timeout: 5000 });
      console.log("Server test response:", response.data);
      alert(`Server connection successful! Response: ${JSON.stringify(response.data)}`);
    } catch (err) {
      console.error("Server test failed:", err);
      alert(`Server connection failed: ${err.response?.status || err.message}`);
    }
  };

  // Test applications endpoint specifically
  const testApplicationsEndpoint = async () => {
    try {
      console.log("Testing applications endpoint:", `${API_BASE_URL}/api/applications`);
      const response = await axios.get(`${API_BASE_URL}/api/applications`, { timeout: 5000 });
      console.log("Applications endpoint response:", response.data);
      alert(`Applications endpoint working! Response: ${JSON.stringify(response.data)}`);
    } catch (err) {
      console.error("Applications endpoint test failed:", err);
      const errorMsg = err.response ? 
        `HTTP ${err.response.status}: ${err.response.statusText}` : 
        err.message;
      alert(`Applications endpoint failed: ${errorMsg}`);
    }
  };

  if (submitted) {
    return (
      <section className="min-h-screen font-primary py-12 px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-green-600 p-6 text-center">
            <h1 className="text-3xl font-bold text-white">
              Application Submitted!
            </h1>
          </div>
          <div className="p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <svg
                className="h-10 w-10 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Thank You!
            </h2>
            <p className="text-gray-600 mb-6">
              Your application has been received. We'll contact you shortly.
            </p>
            <p className="text-sm text-gray-500">
              You'll be redirected to the homepage in a few seconds...
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen font-primary py-12 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-2xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-18">
        <div className="bg-blue-900 p-6 text-center">
          <h1 className="text-3xl font-bold text-white">Program Application</h1>
          <p className="text-blue-100 mt-2">
            Start your journey with us today
          </p>
        </div>

        <div className="p-8">
          {/* Debug section - remove in production */}
          <div className="mb-4 p-3 bg-gray-100 rounded-lg">
            <p className="text-sm text-gray-600">
              <strong>API URL:</strong> {API_BASE_URL}/api/applications
            </p>
            <div className="mt-2 space-x-2">
              <button
                type="button"
                onClick={testConnection}
                className="px-3 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600"
              >
                Test Server Root
              </button>
              <button
                type="button"
                onClick={testApplicationsEndpoint}
                className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
              >
                Test Applications Endpoint
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-900 mb-4"></div>
              <p className="text-lg font-medium text-gray-700">
                Processing your application...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-red-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="+254 700 000000"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                  >
                    <option value="">Select a program</option>
                    <option value="Computer">Computer Training</option>
                    <option value="Hairdressing">Hairdressing</option>
                    <option value="Tailoring">Tailoring</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Information
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Tell us about your expectations or any special requirements..."
                    maxLength="500"
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.message.length}/500 characters
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Apply;