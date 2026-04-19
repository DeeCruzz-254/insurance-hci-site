import React, { useState } from 'react';

const CTA = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400 rounded-full opacity-20 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-400 rounded-full opacity-20 -ml-48 -mb-48"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main CTA */}
        <div className="text-center mb-12 animate-fadeInUp">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Protect Your Future?
          </h2>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Join thousands of customers who trust SecureLife for their insurance needs. 
            Get your free quote today and start your journey to financial security.
          </p>
        </div>

        {/* Email Signup Form */}
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto mb-12 animate-slideInUp"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-900 placeholder-gray-500"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-colors duration-200 whitespace-nowrap"
            >
              Get Quote
            </button>
          </div>
          {submitted && (
            <p className="text-white text-sm mt-3 animate-fadeIn success">
              ✓ Thank you! Check your email for your quote.
            </p>
          )}
        </form>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center text-white animate-fadeInUp">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Instant Quotes</h3>
            <p className="text-orange-100">Get personalized quotes in seconds</p>
          </div>

          <div className="text-center text-white animate-fadeInUp">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Easy Approval</h3>
            <p className="text-orange-100">Approved in minutes, not days</p>
          </div>

          <div className="text-center text-white animate-fadeInUp">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">24/7 Support</h3>
            <p className="text-orange-100">Always here when you need us</p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-16 border-t border-orange-400 border-opacity-30">
          <p className="text-center text-orange-100 mb-6">Trusted by leading organizations</p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="text-white text-center">
              <p className="text-2xl font-bold">ISO 9001</p>
              <p className="text-sm text-orange-100">Certified</p>
            </div>
            <div className="text-white text-center">
              <p className="text-2xl font-bold">A+ Rating</p>
              <p className="text-sm text-orange-100">BBB Accredited</p>
            </div>
            <div className="text-white text-center">
              <p className="text-2xl font-bold">GDPR</p>
              <p className="text-sm text-orange-100">Compliant</p>
            </div>
            <div className="text-white text-center">
              <p className="text-2xl font-bold">SSL Secure</p>
              <p className="text-sm text-orange-100">Encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
