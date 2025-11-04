import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const projects = [
    {
      title: "E-commerce Platform",
      description: "Built a scalable online store with payment integration and inventory management",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop"
    },
    {
      title: "Fitness Mobile App", 
      description: "Cross-platform fitness tracking application with real-time analytics",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop"
    },
    {
      title: "Corporate Website",
      description: "Modern responsive website for international corporation with multi-language support",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
    }
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "24/7", label: "Support" }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Digital Solutions for Modern Business
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            We create elegant digital experiences that drive business growth through innovative technology solutions and thoughtful design.
          </p>
          <div className="space-x-4">
            <Link 
              to="/services" 
              className="bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 inline-block transition-colors"
            >
              Explore Services
            </Link>
            <Link 
              to="/contact" 
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 inline-block transition-colors"
            >
              Get Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized services designed to meet your business needs with precision and excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border border-gray-200 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gray-200 transition-colors">
                <span className="text-gray-700 text-xl">💻</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Web Development</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Custom websites and web applications built with modern technologies and best practices for optimal performance.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Responsive Design</li>
                <li>• E-commerce Solutions</li>
                <li>• CMS Development</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gray-200 transition-colors">
                <span className="text-gray-700 text-xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Mobile Apps</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Native and cross-platform mobile applications designed for seamless user experience across all devices.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• iOS & Android</li>
                <li>• React Native</li>
                <li>• Flutter</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gray-200 transition-colors">
                <span className="text-gray-700 text-xl">☁️</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Cloud Solutions</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Scalable cloud infrastructure and migration services to optimize your business operations and reduce costs.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• AWS & Azure</li>
                <li>• DevOps</li>
                <li>• Scalable Infrastructure</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 inline-block font-medium transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Recent Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow group">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">{project.category}</span>
                  <h3 className="text-lg font-semibold mt-2 mb-3 text-gray-900">{project.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Start Your Project Today</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your ideas and create something remarkable together. We're committed to delivering excellence.
          </p>
          <div className="space-x-4">
            <Link 
              to="/contact" 
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 inline-block transition-colors"
            >
              Get Started
            </Link>
            <Link 
              to="/about" 
              className="border border-gray-600 text-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-800 inline-block transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;