import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, HeartHandshake, IndianRupee } from 'lucide-react';
import { Kalash, Namaskar, Om, Lotus } from './SacredIcons';

const features = [
    {
        icon: <ShieldCheck size={32} />,
        title: "Verified & Experienced",
        description: "Each priest in our network is verified, experienced, and deeply committed to honoring the sanctity of Vedic ceremonies."
    },
    {
        icon: <Clock size={32} />,
        title: "Punctual & Professional",
        description: "We respect the auspicious timing (Muhurat) of your rituals. Our priests arrive fully prepared and on time."
    },
    {
        icon: <HeartHandshake size={32} />,
        title: "Authentic & Devout",
        description: "Rituals performed with pure intent and correct pronunciation, ensuring the spiritual vibrations of your home."
    },
    {
        icon: <IndianRupee size={32} />,
        title: "Transparent Dakshina",
        description: "Clear, respectful pricing with no hidden costs. We honor the priest's knowledge with fair compensation."
    }
];

const WhyChooseUs = () => {
    return (
        <section className="why-choose-us">
            <div className="container">
                {/* Sheet Layer - Placed Scroll Effect */}
                <div className="sheet-layer">
                    <div className="section-header text-center mb-12">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-sacred"
                        >
                            Why Choose Vedavahini?
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="section-description"
                        >
                            A platform where Hindu families can respectfully book authenticated priests for traditional home rituals without compromise.
                        </motion.p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="feature-item"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="icon-wrapper">
                                    {feature.icon}
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                /* Section wrapper provides breathing room around the sheet */
                .why-choose-us {
                    padding: var(--spacing-lg) 0;
                }

                .section-description {
                    color: var(--color-text-muted);
                    max-width: 700px;
                    margin: 0 auto;
                    font-size: 1.15rem;
                }

                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: var(--spacing-xl);
                }

                .feature-item {
                    text-align: center;
                }

                /* No card background - content sits on the sheet */
                .icon-wrapper {
                    display: inline-flex;
                    padding: var(--spacing-sm);
                    background: rgba(212, 128, 29, 0.08); /* Warm Saffron Tint */
                    color: var(--color-primary);
                    border-radius: 50%;
                    margin-bottom: var(--spacing-md);
                    border: 1px solid rgba(212, 128, 29, 0.1);
                }

                .feature-item h3 {
                    margin-bottom: var(--spacing-xs);
                    font-size: 1.35rem;
                    color: var(--color-text-main);
                    font-family: var(--font-family-serif);
                }

                .feature-item p {
                    color: var(--color-text-muted);
                    font-size: 1rem;
                    line-height: 1.6;
                }
            `}</style>
        </section>
    );
};

export default WhyChooseUs;
