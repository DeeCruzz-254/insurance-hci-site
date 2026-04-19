import React, { useState } from 'react';

const Navbar = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search for:', searchQuery);
    // Implement search functionality
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-lg'
          : 'bg-white bg-opacity-95 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SL</span>
              </div>
              <span className="text-xl font-bold text-gray-900 hidden sm:inline">
                SecureLife
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Services
            </a>
            <a
              href="#why-us"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Why Us
            </a>
            <a
              href="#testimonials"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
            >
              Contact
            </a>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-orange-500"
          >
            <input
              type="text"
              placeholder="Search insurance..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-gray-700 placeholder-gray-500 w-48"
              aria-label="Search insurance"
            />
            <button
              type="submit"
              className="ml-2 text-gray-500 hover:text-orange-500 transition-colors"
              aria-label="Submit search"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </form>

          {/* CTA Button */}
          <button className="hidden md:block btn-primary">
            Get Quote
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 animate-fadeInUp">
            <div className="space-y-3 px-4">
              <a
                href="#services"
                className="block text-gray-700 hover:text-orange-500 transition-colors font-medium py-2"
              >
                Services
              </a>
              <a
                href="#why-us"
                className="block text-gray-700 hover:text-orange-500 transition-colors font-medium py-2"
              >
                Why Us
              </a>
              <a
                href="#testimonials"
                className="block text-gray-700 hover:text-orange-500 transition-colors font-medium py-2"
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className="block text-gray-700 hover:text-orange-500 transition-colors font-medium py-2"
              >
                Contact
              </a>
              <form
                onSubmit={handleSearch}
                className="flex items-center bg-gray-100 rounded-lg px-3 py-2 mt-4"
              >
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none text-gray-700 placeholder-gray-500 flex-1"
                  aria-label="Search insurance mobile"
                />
                <button
                  type="submit"
                  className="text-gray-500 hover:text-orange-500 transition-colors"
                  aria-label="Submit search mobile"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </form>
              <button className="w-full btn-primary mt-4">Get Quote</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
