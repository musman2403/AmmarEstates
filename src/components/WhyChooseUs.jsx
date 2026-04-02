import React from 'react';
import { Shield, Clock, Users, Globe, Award, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
    const reasons = [
        {
            icon: <Shield size={24} />,
            title: "Secured Investments",
            desc: "Rigorous property verification system for every listing."
        },
        {
            icon: <Clock size={24} />,
            title: "15+ Years Trust",
            desc: "A legacy of trust in Bahria Town's luxury market."
        },
        {
            icon: <Users size={24} />,
            title: "Expert Advisors",
            desc: "Personalized guidance from seasoned real estate scouts."
        },
        {
            icon: <Globe size={24} />,
            title: "Overseas Specialized",
            desc: "Dedicated desk for our international clientele."
        },
        {
            icon: <TrendingUp size={24} />,
            title: "High ROI Focus",
            desc: "Strategically selected plots for maximum capital gains."
        },
        {
            icon: <Award size={24} />,
            title: "Quality Construction",
            desc: "Standardized construction with premium grey structures."
        }
    ];

    return (
        <section id="why-choose-us" className="section-padding bg-dark" style={{ borderTop: '1px solid var(--glass-border)' }}>
            <div className="container">
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   className="text-center mb-5"
                >
                    <h2 className="section-title">Why Trust <span>Ammar Estate?</span></h2>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        We don't just sell plots; we build wealth security for families across the globe.
                    </p>
                </motion.div>

                <div className="grid-3 mt-4">
                    {reasons.map((item, index) => (
                        <motion.div 
                           key={index}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.5, delay: index * 0.1 }}
                           style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem' }}
                           className="glass-card"
                        >
                            <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                                {item.icon}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: '700' }}>{item.title}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
