import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', date: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <h2 className="text-center font-serif text-4xl md:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="text-center text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Ready to book your dream wedding shoot? Have a question? Fill out the form below, and we'll be thrilled to connect with you.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Booking Form */}
          <AnimatedSection className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="font-serif text-2xl font-bold mb-6">
              Book Your Wedding Shoot
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-400 focus:border-blue-400"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-400 focus:border-blue-400"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                  Event Date
                </label>
                <input
                  type="date"
                  name="date"
                  id="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-400 focus:border-blue-400"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-400 focus:border-blue-400"
                ></textarea>
              </div>

              {/* 🔲 Black Button */}
              <button
                type="submit"
                className="w-full bg-black text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-800 transition duration-300 transform hover:scale-105"
              >
                Send Inquiry
              </button>
            </form>
          </AnimatedSection>

          {/* Studio Location */}
          <AnimatedSection>
            <div className="h-full bg-gray-200 rounded-lg shadow-lg overflow-hidden flex flex-col">
              <div
                className="flex-grow bg-cover bg-center"
                style={{ backgroundImage: 'url(/images/map-placeholder.jpg)' }}
              >
                <div className="w-full h-full bg-black/30 flex items-center justify-center">
                  <div className="text-center bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-md">
                    <h4 className="font-serif font-bold text-xl text-gray-800 mb-2">
                      Studio Location
                    </h4>
                    <p className="text-gray-700 text-base font-medium">
                      📍Rayokottai road, Krishnagiri, Tamil Nadu
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      Visit us for bookings and consultations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
