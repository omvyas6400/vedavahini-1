import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { label: "Rituals Completed", value: "2,000+" },
    { label: "Verified Priests", value: "150+" },
    { label: "Happy Families", value: "1,800+" },
    { label: "Years of Service", value: "5+" },
];

const TrustIndicators = () => {
    return (
        <section className="trust-section">
            <div className="container">
                <div className="trust-grid">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="trust-item"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="trust-value">{stat.value}</div>
                            <div className="trust-label">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .trust-section {
                    padding: var(--spacing-lg) 0;
                    border-top: 1px solid rgba(232, 213, 196, 0.3);
                    border-bottom: 1px solid rgba(232, 213, 196, 0.3);
                    background: rgba(255, 255, 255, 0.3);
                }

                .trust-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: var(--spacing-md);
                }

                .trust-item {
                    text-align: center;
                }

                .trust-value {
                    font-family: var(--font-family-serif);
                    font-size: 2.5rem;
                    color: var(--color-primary);
                    font-weight: 700;
                    line-height: 1;
                    margin-bottom: 0.5rem;
                }

                .trust-label {
                    color: var(--color-text-muted);
                    font-weight: 500;
                    font-size: 1rem;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                @media (min-width: 768px) {
                    .trust-grid {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }
            `}</style>
        </section>
    );
};

export default TrustIndicators;
