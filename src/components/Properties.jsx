import React from 'react';
import { Bed, Bath, Move, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Properties.css';

const Properties = () => {
    const featuredProperties = [
        {
            image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1471&auto=format&fit=crop",
            title: "Executive Modern Villa",
            location: "Sector C, Bahria Town Lahore",
            price: "PKR 8.5 Crore",
            beds: 5,
            baths: 6,
            sqft: "1 Kanal"
        },
        {
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1470&auto=format&fit=crop",
            title: "Royal Residency Plot",
            location: "Bahria Orchard, phase 4",
            price: "PKR 2.2 Crore",
            beds: 0,
            baths: 0,
            sqft: "10 Marla"
        },
        {
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1470&auto=format&fit=crop",
            title: "Commercial Corner Hub",
            location: "Commercial Area, Sector E",
            price: "PKR 12.0 Crore",
            beds: 2,
            baths: 2,
            sqft: "5 Marla"
        }
    ];

    return (
        <section id="properties" className="section-padding" style={{ background: 'var(--bg-section)' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <motion.div
                       initial={{ opacity: 0, x: -30 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                    >
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>Elite <span>Listings</span></h2>
                        <p style={{ color: 'var(--text-muted)' }}>Curated premium properties for distinguished investors.</p>
                    </motion.div>
                    
                    <motion.button 
                       initial={{ opacity: 0, x: 30 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       className="view-all-btn"
                    >
                        View All Listings <ArrowRight size={18} />
                    </motion.button>
                </div>

                <div className="grid-3 mt-4">
                    {featuredProperties.map((prop, index) => (
                        <motion.div 
                           key={index}
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.5, delay: index * 0.1 }}
                           className="property-card"
                        >
                            <div className="property-img">
                                <img src={prop.image} alt={prop.title} />
                                <div className="property-tag">Featured</div>
                                <div className="property-price">{prop.price}</div>
                            </div>
                            <div className="property-info">
                                <h3 className="property-title">{prop.title}</h3>
                                <div className="property-location">{prop.location}</div>
                                <div className="property-features">
                                    <div className="feat-item"><Bed size={16} /> {prop.beds}</div>
                                    <div className="feat-item"><Bath size={16} /> {prop.baths}</div>
                                    <div className="feat-item"><Move size={16} /> {prop.sqft}</div>
                                </div>
                                <button className="property-details-btn">Property Details</button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Properties;
