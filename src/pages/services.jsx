import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies and best practices for optimal performance and user experience.",
      features: ["Responsive Design", "E-commerce Solutions", "CMS Development", "API Integration", "Progressive Web Apps", "Performance Optimization"],
      icon: "💻",
      price: "From $2,000",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
    },
    {
      title: "Mobile App Development", 
      description: "Native and cross-platform mobile applications designed for seamless user experience across iOS and Android platforms.",
      features: ["iOS Development", "Android Development", "React Native", "Flutter", "App Store Deployment", "Push Notifications"],
      icon: "📱",
      price: "From $3,000",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop"
    },
    {
      title: "UI/UX Design",
      description: "User-centered design approach focusing on usability, accessibility, and creating beautiful, intuitive interfaces.",
      features: ["User Research", "Wireframing", "Prototyping", "User Testing", "Design Systems", "Brand Identity"],
      icon: "🎨",
      price: "From $1,500",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop"
    },
    {
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services to optimize your business operations and reduce costs.",
      features: ["AWS Services", "Google Cloud", "Microsoft Azure", "DevOps", "Serverless Architecture", "Database Management"],
      icon: "☁️",
      price: "From $1,000/month",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop"
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to enhance your online presence and drive business growth.",
      features: ["SEO Optimization", "Social Media Marketing", "Content Strategy", "Email Marketing", "Analytics", "PPC Campaigns"],
      icon: "📈",
      price: "From $800/month",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
    },
    {
      title: "IT Consulting",
      description: "Expert technology consulting to help you make informed decisions and optimize your IT infrastructure.",
      features: ["Technology Audit", "Strategic Planning", "System Architecture", "Security Assessment", "Digital Transformation", "Training"],
      icon: "🔧",
      price: "From $150/hour",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We start by understanding your requirements, goals, and target audience to create a comprehensive plan.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop"
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "We create detailed wireframes and interactive prototypes to visualize the final product.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop"
    },
    {
      step: "03", 
      title: "Development",
      description: "Our experienced developers bring your project to life using the latest technologies and best practices.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=200&fit=crop"
    },
    {
      step: "04",
      title: "Testing & Quality Assurance",
      description: "We conduct thorough testing to ensure quality, performance, and security standards are met.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop"
    },
    {
      step: "05",
      title: "Deployment",
      description: "We manage the deployment process to ensure a smooth launch and optimal performance.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop"
    },
    {
      step: "06",
      title: "Support & Maintenance",
      description: "We provide ongoing support and maintenance to keep your project updated and secure.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions designed to help your business grow, innovate, and succeed in today's competitive landscape.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow group">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-2xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm">Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600 text-sm">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-lg font-semibold text-gray-900">{service.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Our Process</h2>
          <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            We follow a structured, transparent process to ensure every project is delivered on time, within budget, and exceeds expectations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Begin?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and create a solution that drives your business forward with precision and elegance.
          </p>
          <div className="space-x-4">
            <a 
              href="/contact" 
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 inline-block transition-colors"
            >
              Get Free Quote
            </a>
            <a 
              href="tel:+6281234567890" 
              className="border border-gray-600 text-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-800 inline-block transition-colors"
            >
              Schedule Call
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;