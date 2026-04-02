import React from 'react';
import { Phone, Mail, Instagram, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import './Agents.css';

const Agents = () => {
    const agents = [
        {
            name: "Ammar Ahmed",
            role: "Founder & CEO",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1374&auto=format&fit=crop",
            phone: "+92 322 4181518",
            email: "ammar@ammarestate.com"
        },
        {
            name: "Usman Ali",
            role: "Senior Consultant",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1470&auto=format&fit=crop",
            phone: "+92 300 1234567",
            email: "usman@ammarestate.com"
        },
        {
            name: "Sara Khan",
            role: "Investment Advisor",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1376&auto=format&fit=crop",
            phone: "+92 301 7654321",
            email: "sara@ammarestate.com"
        }
    ];

    return (
        <section id="agents" className="section-padding">
            <div className="container">
                <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   className="text-center mb-5"
                >
                    <h2 className="section-title">Meet Our <span>Expert Advisors</span></h2>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        Dedicated professionals committed to securing the best returns for your investments.
                    </p>
                </motion.div>

                <div className="grid-3 mt-4">
                    {agents.map((agent, index) => (
                        <motion.div 
                           key={index}
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.5, delay: index * 0.1 }}
                           className="agent-card glass-card"
                        >
                            <div className="agent-img-wrap">
                                <img src={agent.image} alt={agent.name} className="agent-img" />
                            </div>
                            <div className="agent-details">
                                <h3 className="agent-name">{agent.name}</h3>
                                <p className="agent-role">{agent.role}</p>
                                
                                <div className="agent-contact">
                                    <div className="contact-item">
                                        <Phone size={16} /> {agent.phone}
                                    </div>
                                    <div className="contact-item">
                                        <Mail size={16} /> {agent.email}
                                    </div>
                                </div>
                                
                                <div className="agent-social">
                                    <a href="#"><Instagram size={18} /></a>
                                    <a href="#"><Linkedin size={18} /></a>
                                    <a href="#" className="whatsapp-agent-btn">
                                       Hire Advisor
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Agents;
