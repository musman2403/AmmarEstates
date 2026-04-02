import React from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="footer-brand"
                    >
                        <div className="logo mb-4">
                            <Building className="logo-icon" />
                            <span>Ammar <span>Estate</span></span>
                        </div>
                        <p className="footer-description">
                            The premier real estate agency in Bahria Town, Lahore. We offer specialized services for buying, selling, and constructing residential and commercial luxury properties.
                        </p>
                        <div className="social-links">
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </motion.div>

                    <div className="footer-links">
                        <h4>Explore</h4>
                        <ul>
                            <li><a href="#hero">Overview</a></li>
                            <li><a href="#services">Our Services</a></li>
                            <li><a href="#properties">Listings</a></li>
                            <li><a href="#agents">Advisors</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <div className="contact-info">
                            <div className="info-item">
                                <MapPin size={18} />
                                <span>Main Boulevard, Sector C, Bahria Town Lahore</span>
                            </div>
                            <div className="info-item">
                                <Phone size={18} />
                                <span>+92 322 4181518</span>
                            </div>
                            <div className="info-item">
                                <Mail size={18} />
                                <span>info@ammarestate.com</span>
                            </div>
                        </div>
                    </div>

                    <div className="footer-newsletter glass-card">
                        <h4>Get Elite Updates</h4>
                        <p>Join our VIP list for new listings.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Your Email" />
                            <button><Send size={18} /></button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Ammar Estate & Builder. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
