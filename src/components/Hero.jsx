import React from 'react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-white via-orange-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slideInLeft">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your <span className="text-gradient">Financial Security</span> Matters
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Comprehensive insurance solutions designed to protect what matters most. 
              Get instant quotes and secure your future today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">
                Get Started Now
              </button>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold text-orange-500">50K+</p>
                <p className="text-gray-600 text-sm">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">24/7</p>
                <p className="text-gray-600 text-sm">Customer Support</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">99%</p>
                <p className="text-gray-600 text-sm">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="animate-slideInRight relative">
            <div className="relative w-full h-96 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl shadow-2xl flex items-center justify-center">
              {/* Decorative Elements */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-orange-300 rounded-full opacity-50"></div>
              <div className="absolute bottom-20 right-10 w-32 h-32 bg-orange-200 rounded-full opacity-30"></div>
              
              {/* Main Icon */}
              <div className="relative z-10 text-center">
                <svg
                  className="w-32 h-32 text-white mx-auto mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                <p className="text-white text-lg font-semibold">Protected & Secure</p>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-6 w-72 card hover-lift">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-orange-500"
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
                <div>
                  <p className="font-semibold text-gray-900">Instant Approval</p>
                  <p className="text-sm text-gray-600">Get approved in minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
