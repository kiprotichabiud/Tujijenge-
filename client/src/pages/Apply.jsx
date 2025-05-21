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
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [diagnosticInfo, setDiagnosticInfo] = useState({});
  const navigate = useNavigate();

  // Check server connectivity on component mount
  useEffect(() => {
    const checkServerConnectivity = async () => {
      const baseUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
      
      console.log("🔍 DIAGNOSTIC: Checking server connectivity...");
      console.log("🔍 Backend URL from env:", import.meta.env.VITE_BACKEND_URL);
      console.log("🔍 Using URL:", baseUrl);
      
      try {
        // Test the root endpoint first
        const response = await fetch(`${baseUrl}/`, {
          method: 'GET',
          headers: { 'Accept': 'application/json' }
        });
        
        console.log("🔍 Root endpoint response status:", response.status);
        
        if (response.ok) {
          const text = await response.text();
          console.log("🔍 Root endpoint response:", text);
          setDiagnosticInfo(prev => ({
            ...prev,
            serverReachable: true,
            rootResponse: text
          }));
        } else {
          setDiagnosticInfo(prev => ({
            ...prev,
            serverReachable: false,
            rootError: `Status: ${response.status}`
          }));
        }
      } catch (err) {
        console.log("🔍 Server connectivity error:", err.message);
        setDiagnosticInfo(prev => ({
          ...prev,
          serverReachable: false,
          rootError: err.message
        }));
      }
    };

    checkServerConnectivity();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { fullName, email, phone, program } = formData;

    if (!fullName || !email || !phone || !program) {
      setError("Please fill in all required fields");
      setIsLoading(false);
      return;
    }

    const baseUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
    const endpoint = `${baseUrl}/api/applications`;
    
    console.log("🚀 SUBMISSION ATTEMPT:");
    console.log("🚀 Full URL:", endpoint);
    console.log("🚀 Data being sent:", formData);
    console.log("🚀 Current origin:", window.location.origin);
    
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      console.log("📡 Response received:");
      console.log("📡 Status:", response.status);
      console.log("📡 Status Text:", response.statusText);
      console.log("📡 Headers:", Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const errorText = await response.text();
        console.log("❌ Error response body:", errorText);
        
        if (response.status === 404) {
          throw new Error(`404 Error: The endpoint ${endpoint} was not found on the server. Check if your backend server is running and the route is correctly defined.`);
        } else if (response.status === 500) {
          throw new Error(`500 Error: Server internal error. Check server logs.`);
        } else if (response.status === 0) {
          throw new Error(`Network Error: Cannot reach the server at ${baseUrl}. Check if the server is running.`);
        } else {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      }

      const responseData = await response.json();
      console.log("✅ Success response:", responseData);
      
      setSubmitted(true);
      setIsLoading(false);
      setTimeout(() => navigate("/"), 10000);

    } catch (err) {
      console.error("💥 Submission error:", err);
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen font-primary py-12 px-4 flex items-center">
      <div className="max-w-2xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-blue-900 p-6 text-center">
          <h1 className="text-3xl font-bold text-white">Program Application</h1>
          <p className="text-blue-100 mt-2">
            {submitted ? "We'll review your application shortly" : "Start your journey with us today"}
          </p>
        </div>

        {/* Diagnostic Information Panel */}
        <div className="bg-gray-50 p-4 border-b">
          <details className="cursor-pointer">
            <summary className="font-semibold text-sm text-gray-700">🔧 Connection Diagnostics (Click to expand)</summary>
            <div className="mt-3 text-xs space-y-2">
              <div>
                <strong>Backend URL:</strong> {import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"}
              </div>
              <div>
                <strong>Target Endpoint:</strong> {(import.meta.env.VITE_BACKEND_URL || "http://localhost:5000") + "/api/applications"}
              </div>
              <div>
                <strong>Frontend Origin:</strong> {window.location.origin}
              </div>
              <div>
                <strong>Server Status:</strong> 
                <span className={diagnosticInfo.serverReachable ? "text-green-600" : "text-red-600"}>
                  {diagnosticInfo.serverReachable ? " ✅ Reachable" : " ❌ Not Reachable"}
                </span>
              </div>
              {diagnosticInfo.rootResponse && (
                <div>
                  <strong>Server Response:</strong> {diagnosticInfo.rootResponse}
                </div>
              )}
              {diagnosticInfo.rootError && (
                <div>
                  <strong>Connection Error:</strong> <span className="text-red-600">{diagnosticInfo.rootError}</span>
                </div>
              )}
            </div>
          </details>
        </div>

        <div className="p-8">
          {isLoading ? (
            <div className="flex flex-col items-center py-12">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-2 border-4 border-orange-600 border-b-transparent rounded-full animate-spin"></div>
              </div>
              <p className="mt-6 text-lg font-medium text-gray-700">Processing your application...</p>
            </div>
          ) : submitted ? (
            <div className="text-center py-8">
              <div className="flex justify-center items-center mb-4">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Application Submitted!</h2>
              <p className="text-gray-600">Thank you for applying. We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                  <div className="text-sm text-red-700 font-medium mb-2">Submission Failed:</div>
                  <div className="text-sm text-red-600">{error}</div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    id="fullName"
                    autoComplete="name"
                    required
                    maxLength="100"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    autoComplete="tel"
                    required
                    pattern="[0-9+\-]{9,15}"
                    title="Please enter a valid phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="+254 700 000000"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="program" className="block text-sm font-medium text-gray-700">
                    Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="program"
                    id="program"
                    required
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a program</option>
                    <option value="Computer">Computer</option>
                    <option value="Hairdressing">Hairdressing</option>
                    <option value="Tailoring">Tailoring</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us more about yourself or why you're interested..."
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition duration-300 font-semibold"
                >
                  Submit Application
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