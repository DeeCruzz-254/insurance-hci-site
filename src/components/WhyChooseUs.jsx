import React from 'react';

const WhyChooseUs = () => {
  const reasons = [
    {
      id: 1,
      title: 'Expert Team',
      description: 'Our team of insurance experts has over 50 years of combined experience.',
      icon: '👥',
    },
    {
      id: 2,
      title: 'Fast Claims',
      description: 'Get your claims processed within 48 hours with our streamlined system.',
      icon: '⚡',
    },
    {
      id: 3,
      title: 'Transparent Pricing',
      description: 'No hidden fees. What you see is what you pay with full transparency.',
      icon: '💰',
    },
    {
      id: 4,
      title: '24/7 Support',
      description: 'Round-the-clock customer support available via phone, chat, and email.',
      icon: '📞',
    },
    {
      id: 5,
      title: 'Customizable Plans',
      description: 'Tailor your insurance coverage to match your specific needs perfectly.',
      icon: '⚙️',
    },
    {
      id: 6,
      title: 'Easy Online Portal',
      description: 'Manage your policies, file claims, and track status from anywhere.',
      icon: '💻',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-gradient-to-br from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-gradient">SecureLife</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to providing the best insurance experience with unmatched service quality
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={reason.id}
              className="bg-white rounded-xl p-8 shadow-soft hover:shadow-lg transition-all duration-300 animate-fadeInUp hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-5xl mb-4">{reason.icon}</div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-fadeInUp">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left Side */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-12 text-white">
              <h3 className="text-3xl font-bold mb-8">SecureLife Advantage</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Instant online quotes and policy activation</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>AI-powered personalized recommendations</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Mobile app for policy management</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Loyalty rewards program with exclusive benefits</span>
                </li>
              </ul>
            </div>

            {/* Right Side */}
            <div className="p-12 bg-gray-50">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Industry Standard</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Manual quote process</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Generic policy recommendations</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Limited online access</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Standard customer support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
