import React from 'react';

const About = () => {
  const team = [
    {
      name: "John Doe",
      position: "CEO & Founder",
      bio: "15+ years in tech industry, passionate about innovation and business growth",
      expertise: ["Strategy", "Leadership", "Business Development"],
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Jane Smith",
      position: "CTO",
      bio: "Expert in software architecture and scalable cloud solutions",
      expertise: ["System Design", "Cloud Infrastructure", "DevOps"],
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Mike Johnson",
      position: "Lead Developer",
      bio: "Full-stack developer with focus on performance and user experience",
      expertise: ["React", "Node.js", "Mobile Development"],
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Sarah Wilson",
      position: "UI/UX Designer",
      bio: "Creating intuitive and beautiful user interfaces that enhance user experience",
      expertise: ["UI Design", "UX Research", "Prototyping"],
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const values = [
    {
      title: "Excellence",
      description: "We strive for excellence in every project, paying attention to every detail to deliver superior quality.",
      icon: "⭐"
    },
    {
      title: "Innovation",
      description: "We embrace new technologies and methodologies to create forward-thinking solutions.",
      icon: "💡"
    },
    {
      title: "Collaboration",
      description: "We believe in working closely with our clients to understand their vision and goals.",
      icon: "🤝"
    },
    {
      title: "Reliability",
      description: "We deliver on our promises and provide consistent, reliable service to our clients.",
      icon: "🛡️"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About TechSolutions</h1>
          <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
            We are a team of passionate developers, designers, and strategists dedicated to creating 
            sophisticated digital solutions that drive business growth and innovation.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Journey</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2020, TechSolutions began as a small team with a shared vision: 
                  to create digital solutions that combine technical excellence with elegant design.
                </p>
                <p>
                  Over the years, we've had the privilege of working with diverse clients, 
                  from startups to established enterprises, helping them navigate their digital transformation.
                </p>
                <p>
                  Our approach is built on understanding our clients' unique challenges and 
                  delivering solutions that not only meet but exceed their expectations.
                </p>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" 
                alt="Our Office"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Philosophy</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Mission</h4>
                  <p className="text-gray-600 leading-relaxed">
                    To deliver sophisticated digital solutions that empower businesses to achieve their goals 
                    through technology, innovation, and exceptional craftsmanship.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Vision</h4>
                  <p className="text-gray-600 leading-relaxed">
                    To be the preferred partner for businesses seeking elegant, efficient, 
                    and effective digital solutions that stand the test of time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-semibold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow group">
                <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full border-4 border-gray-200 group-hover:border-gray-300 transition-colors">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-1 text-gray-900">{member.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{member.position}</p>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">{member.bio}</p>
                <div className="flex flex-wrap justify-center gap-1">
                  {member.expertise.map((skill, skillIndex) => (
                    <span key={skillIndex} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop" 
                alt="Our Workspace"
                className="w-full h-80 object-cover rounded-lg shadow-md"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Workspace</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our modern office space is designed to foster creativity and collaboration. 
                We believe that a great environment leads to great work.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Located in the heart of the city, our workspace is equipped with state-of-the-art 
                technology and comfortable amenities to ensure our team can deliver their best work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-gray-400 text-sm">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">30+</div>
              <div className="text-gray-400 text-sm">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-gray-400 text-sm">Team Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">5+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;