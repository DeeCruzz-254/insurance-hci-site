import React, { useState } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Business Owner',
      image: '👩‍💼',
      rating: 5,
      text: 'SecureLife made getting insurance so easy. The process was transparent and I got approved in minutes. Highly recommended!',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Software Engineer',
      image: '👨‍💻',
      rating: 5,
      text: 'The customer support team is incredibly responsive. They answered all my questions and helped me choose the perfect plan.',
    },
    {
      id: 3,
      name: 'Emma Williams',
      role: 'Freelancer',
      image: '👩‍🎨',
      rating: 5,
      text: 'I love the mobile app! Managing my policies is now so convenient. The interface is intuitive and user-friendly.',
    },
    {
      id: 4,
      name: 'David Martinez',
      role: 'Family Man',
      image: '👨‍👩‍👧‍👦',
      rating: 5,
      text: 'Filing a claim was hassle-free. I got my reimbursement within 48 hours. This is the best insurance company I\'ve dealt with.',
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-gradient">Customers Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust SecureLife for their insurance needs
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative animate-fadeInUp">
          {/* Main Testimonial */}
          <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-12 shadow-lg border border-orange-100">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Avatar and Info */}
              <div className="flex-shrink-0 text-center lg:text-left">
                <div className="text-8xl mb-4">{testimonials[activeIndex].image}</div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {testimonials[activeIndex].name}
                </h3>
                <p className="text-orange-500 font-semibold mb-4">
                  {testimonials[activeIndex].role}
                </p>

                {/* Rating */}
                <div className="flex gap-1 justify-center lg:justify-start">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-orange-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <div className="flex-1">
                <svg
                  className="w-12 h-12 text-orange-200 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.5-5-7-5S0 3.75 0 5v10c0 7 4 8 7 8z" />
                </svg>
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  "{testimonials[activeIndex].text}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-600">Verified Customer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-600 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Indicators */}
            <div className="flex gap-2 items-center">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-orange-500 w-8'
                      : 'bg-orange-200 hover:bg-orange-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-600 transition-colors"
              aria-label="Next testimonial"
            >
              <svg
                className="w-6 h-6"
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
            </button>
          </div>

          {/* Testimonial Counter */}
          <p className="text-center text-gray-600 mt-6">
            {activeIndex + 1} / {testimonials.length}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center animate-fadeInUp">
            <p className="text-4xl font-bold text-orange-500 mb-2">50K+</p>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="text-center animate-fadeInUp">
            <p className="text-4xl font-bold text-orange-500 mb-2">4.9/5</p>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="text-center animate-fadeInUp">
            <p className="text-4xl font-bold text-orange-500 mb-2">99%</p>
            <p className="text-gray-600">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
