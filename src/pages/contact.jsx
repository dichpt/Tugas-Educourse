import React, { useState } from 'react';
import emailjs from 'emailjs-com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.send(
      'service_aix6a3j',      // Service ID
      'template_kzqmz3j',     // Template ID
      formData,
      'QmiU6ZkuObEyKHLR3'     // Public Key
    )
    .then(() => {
      alert('Yay pesanmu berhasil masuk. Tunggu sebentar yaa, kami akan menghubungi kamu kembali!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      console.error('❌ Gagal mengirim pesan:', error);
      alert('Gagal mengirim pesan. Coba lagi nanti.');
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_aix6a3j',
      'template_64wwq6f', 
      { email: newsletterEmail },
      'QmiU6ZkuObEyKHLR3'
    )
    .then(() => {
      alert('✅ Terima kasih sudah berlangganan newsletter!');
      setNewsletterEmail('');
    })
    .catch((error) => {
      console.error('❌ Gagal mengirim newsletter:', error);
    });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get in touch with us. We're here to help you with your digital transformation journey.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form Section */}
          <div>
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">TechSolutions</h2>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">Digital Agency</h3>
              <h4 className="text-gray-600 mb-1">Jakarta Office</h4>
              <h4 className="text-gray-600 mb-6">Since 2020</h4>
              
              <div className="space-y-2 text-gray-600">
                <p>📧 hello@techsolutions.com</p>
                <p>📞 +62 812 3456 7890</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-colors"
                  placeholder="Tell us about your project, goals, and timeline..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium transition-colors ${
                  isSubmitting 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Newsletter & Contact Info */}
          <div className="space-y-12">
            {/* Newsletter Section */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Stay Updated</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Subscribe to our newsletter for the latest insights, project updates, and industry trends delivered to your inbox.
              </p>
              
              <form onSubmit={handleNewsletter} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-800 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
                >
                  Subscribe to Newsletter
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-gray-700 text-lg">📞</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-lg">+62 812 3456 7890</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Available Monday to Friday, 9:00 AM - 6:00 PM for immediate assistance and consultation.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-gray-700 text-lg">✉️</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-lg">hello@techsolutions.com</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Send us detailed project requirements. We typically respond within 24 hours with initial feedback.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-gray-700 text-lg">📍</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-lg">Jakarta, Indonesia</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Visit our modern office for face-to-face consultation, project discussions, and collaborative sessions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-gray-700 text-lg">🕒</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-lg">Business Hours</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Monday - Friday: 9:00 AM - 6:00 PM<br/>
                    Saturday: 9:00 AM - 2:00 PM<br/>
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Office Image */}
            <div className="border-t border-gray-200 pt-8">
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=300&fit=crop" 
                  alt="Our Office"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Visit Our Office</h4>
                  <p className="text-gray-600 text-sm">
                    Our modern workspace is designed for creativity and collaboration. 
                    Schedule a visit to discuss your project in person.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="bg-gray-50 border-t border-gray-200 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Find Our Office</h2>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">🗺️</div>
                <p className="text-gray-600 mb-2">Interactive Map</p>
                <p className="text-gray-500 text-sm">TechSolutions Office Location</p>
                <p className="text-gray-500 text-sm mt-2">Jakarta, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;