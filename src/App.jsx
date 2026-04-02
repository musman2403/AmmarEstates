import React from 'react';
import Navbar from './components/Navbar';
import Hero1 from './components/Hero1';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Properties from './components/Properties';
import Agents from './components/Agents';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import './App.css';

function App() {
  const whatsappNumber = "923224181518"; // Corrected for international link
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hello%20Ammar%20Estate,%20I'm%20interested%20in%20your%20property%20services.`;

  return (
    <div className="app-wrapper">
      <Navbar />
      
      <main>
        {/* Section 1: Hero with Background Video (Search + Stats) */}
        <Hero1 />
        
        {/* Section 2: Why Choose Us (Trust and Heritage) */}
        <WhyChooseUs />
        
        {/* Section 3: Professional Real Estate Services */}
        <Services />
        
        {/* Section 4: Elite Property Listings */}
        <Properties />
        
        {/* Section 5: Expert Advisors (Agents Details) */}
        <Agents />
        
        {/* Section 6: Client Success Stories (Testimonials) */}
        <Testimonials />
        
        {/* Section 7: Strategic Locations & Detailed Contact (Footer) */}
        <Footer />
      </main>

      {/* Floating WhatsApp Button as requested */}
      <a 
        href={whatsappLink} 
        className="whatsapp-float flex-center" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Contact Ammar Estate on WhatsApp"
      >
        <MessageCircle size={32} color="white" fill="white" />
      </a>
    </div>
  );
}

export default App;
