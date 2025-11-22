import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import StatsSection from './components/statssection';
import VideoSection from './components/VideoSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/Portfolio';
import ContactSection from './components/ContactSection';
import ServicesSection from './components/servicessection';
import Footer from './components/Footer';
import ScrollToTopButton from './components/scrolltotopbutton';
import ClickEffect from "./components/clickeffect";



const App: React.FC = () => {
  return (
    <div className="font-sans bg-gradient-to-b from-white via-gray-100 to-gray-900 text-gray-800 relative">
      <ClickEffect /> 
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        
        <ServicesSection />
        <GallerySection />
        <VideoSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default App;
