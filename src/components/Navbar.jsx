import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Home } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <div className="logo">
                    <Home className="logo-icon" />
                    <span>Ammar <span>Estate</span></span>
                </div>

                <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                    <a href="#hero" onClick={toggleMobileMenu}>Overview</a>
                    <a href="#services" onClick={toggleMobileMenu}>Services</a>
                    <a href="#properties" onClick={toggleMobileMenu}>Elite Listings</a>
                    <a href="#agents" onClick={toggleMobileMenu}>Advisors</a>
                    <a href="#testimonials" onClick={toggleMobileMenu}>Success Stories</a>
                    <a href="#contact" className="contact-btn" onClick={toggleMobileMenu}>
                        <Phone size={18} /> Call Now
                    </a>
                </div>

                <div className="mobile-toggle" onClick={toggleMobileMenu}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
