import React from 'react';
import AnimatedSection from './AnimatedSection';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="rounded-lg shadow-2xl overflow-hidden">
              <img src="/images/about01.jpg" alt="A photographer in their studio" className="w-full h-full object-cover"/>
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-gray-800">About Snow Photography</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We are a team of passionate storytellers who believe in the power of a single moment. Our photography style is a blend of modern elegance and timeless romance, focusing on authentic emotions and candid interactions.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our mission is to create more than just beautiful photos; we aim to craft a visual legacy of your love story. We pour our hearts into every wedding, ensuring that your day is captured with the artistry and care it deserves.
            </p>
            <p className="text-gray-600 leading-relaxed font-semibold">
              Let us tell your story.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;