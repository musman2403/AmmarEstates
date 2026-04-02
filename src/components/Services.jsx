import React from 'react';
import { Home, Key, ShieldCheck, PenTool, Layout, FileSearch } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            icon: <Home size={32} />,
            title: "Property Sales",
            description: "Expert marketing and sales strategies for premium residential villas and commercial plots in Bahria Town."
        },
        {
            icon: <PenTool size={32} />,
            title: "Interior Design",
            description: "Bespoke interior solutions that match your luxury lifestyle, from modern minimalist to classic elegance."
        },
        {
            icon: <Layout size={32} />,
            title: "Construction",
            description: "State-of-the-art construction with premium materials and structural integrity focusing on modern architecture."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Property Management",
            description: "Worry-free management for overseas clients, ensuring your assets are maintained and profitable."
        },
        {
            icon: <Key size={32} />,
            title: "Leasing & Rental",
            description: "Targeted tenant filtering and documentation for high-value rental returns on commercial and residential units."
        },
        {
            icon: <FileSearch size={32} />,
            title: "Legal Consultancy",
            description: "Secure property verification and legal documentation for transfers and development approvals."
        }
    ];

    return (
        <section id="services" className="section-padding bg-dark">
            <div className="container">
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.6 }}
                   className="text-center mb-5"
                >
                    <h2 className="section-title">Our Premium <span>Services</span></h2>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        Over a decade of excellence in real estate, offering end-to-end solutions for investors and homeowners.
                    </p>
                </motion.div>

                <div className="grid-3 mt-4">
                    {services.map((service, index) => (
                        <motion.div 
                           key={index}
                           initial={{ opacity: 0, scale: 0.9 }}
                           whileInView={{ opacity: 1, scale: 1 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.5, delay: index * 0.1 }}
                           className="glass-card"
                        >
                            <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '600' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
