import React from 'react';
import { Search, MapPin, Building, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero1.css';

const Hero1 = () => {
  return (
    <div id="hero" className="hero-container">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-video"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-building-exterior-441-large.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <span className="hero-tag">Luxury Real Estate Solutions</span>
          <h1>Expertise in <span>Bahria Town</span> & Beyond</h1>
          <p>Ammar Estate & Builder specializes in premium residential and commercial properties. We turn your vision into architectural reality.</p>
          
          <div className="hero-search glass-card">
            <div className="search-group">
              <MapPin size={20} className="search-icon" />
              <div className="input-wrap">
                <label>Location</label>
                <input type="text" placeholder="e.g. Sector C, Bahria Town" />
              </div>
            </div>
            
            <div className="search-group">
              <Building size={20} className="search-icon" />
              <div className="input-wrap">
                <label>Property Type</label>
                <select>
                  <option>Residential Villa</option>
                  <option>Commercial Plot</option>
                  <option>Luxury Apartment</option>
                  <option>Farmhouse</option>
                </select>
              </div>
            </div>

            <div className="search-group">
              <DollarSign size={20} className="search-icon" />
              <div className="input-wrap">
                <label>Budget Range</label>
                <input type="text" placeholder="Min - Max PKR" />
              </div>
            </div>
            
            <button className="search-btn">
              <Search size={22} />
              <span>Explore Listings</span>
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <h3>15+</h3>
              <p>Years of Legacy</p>
            </div>
            <div className="stat-separator"></div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Completed Units</p>
            </div>
            <div className="stat-separator"></div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Client Trust</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero1;
