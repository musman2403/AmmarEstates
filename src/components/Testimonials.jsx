import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
    const reviews = [
        {
            name: "Hajji Muhammad Afzal",
            role: "Property Investor",
            comment: "Ammar Estate and Builders are the most trustworthy people in Bahria Town. They handled my 1-kanal villa construction with extreme professional care.",
            rating: 5
        },
        {
            name: "Dr. Salman Sheikh",
            role: "Overseas Client (UK)",
            comment: "Being abroad, I needed someone I could trust with my plots in Bahria Orchard. Ammar's team provided timely updates and secured a great deal.",
            rating: 5
        },
        {
            name: "Zahid Mehmood",
            role: "Commercial Developer",
            comment: "Highly recommend for commercial projects. Their understanding of the Lahore real estate market is unmatched. Great experience!",
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className="section-padding bg-dark">
            <div className="container">
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   className="text-center mb-5"
                >
                    <h2 className="section-title">Client <span>Success Stories</span></h2>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        Don't just take our word for it—hear from the people who've trusted us with their dreams.
                    </p>
                </motion.div>

                <div className="grid-3 mt-4">
                    {reviews.map((review, index) => (
                        <motion.div 
                           key={index}
                           initial={{ opacity: 0, scale: 0.9 }}
                           whileInView={{ opacity: 1, scale: 1 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.5, delay: index * 0.1 }}
                           className="glass-card"
                           style={{ position: 'relative', paddingTop: '3rem' }}
                        >
                            <div style={{ position: 'absolute', top: '1rem', left: '1rem', color: 'var(--primary)', opacity: '0.3' }}>
                                <Quote size={40} />
                            </div>
                            
                            <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1rem' }}>
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="var(--primary)" color="var(--primary)" />
                                ))}
                            </div>
                            
                            <p style={{ fontStyle: 'italic', color: 'var(--text-main)', marginBottom: '1.5rem', fontSize: '1rem' }}>
                                "{review.comment}"
                            </p>
                            
                            <div>
                                <h4 style={{ color: 'var(--primary)', fontWeight: '700' }}>{review.name}</h4>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{review.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
