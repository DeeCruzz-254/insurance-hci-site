import React from 'react';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Health Insurance',
      description: 'Comprehensive coverage for medical expenses, hospitalization, and preventive care.',
      icon: '🏥',
      color: 'from-orange-400 to-orange-500',
    },
    {
      id: 2,
      title: 'Auto Insurance',
      description: 'Protection for your vehicle with flexible coverage options and fast claims.',
      icon: '🚗',
      color: 'from-orange-500 to-orange-600',
    },
    {
      id: 3,
      title: 'Home Insurance',
      description: 'Safeguard your property and belongings with our comprehensive home coverage.',
      icon: '🏠',
      color: 'from-orange-400 to-orange-500',
    },
    {
      id: 4,
      title: 'Life Insurance',
      description: 'Secure your family\'s future with flexible life insurance plans.',
      icon: '❤️',
      color: 'from-orange-500 to-orange-600',
    },
    {
      id: 5,
      title: 'Travel Insurance',
      description: 'Travel worry-free with comprehensive coverage for international trips.',
      icon: '✈️',
      color: 'from-orange-400 to-orange-500',
    },
    {
      id: 6,
      title: 'Business Insurance',
      description: 'Protect your business with tailored insurance solutions for enterprises.',
      icon: '💼',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Insurance <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of insurance products to meet all your protection needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="card hover-lift animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon Background */}
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-4 text-3xl`}>
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Learn More Link */}
              <a
                href="#"
                className="inline-flex items-center text-orange-500 hover:text-orange-600 font-semibold transition-colors"
              >
                Learn More
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center animate-fadeInUp">
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for?
          </p>
          <button className="btn-secondary">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
