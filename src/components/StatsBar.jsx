import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Sparkles, Award } from 'lucide-react';

const STATS = [
    {
        id: 1,
        label: "Rituals Completed",
        value: "5,000+",
        icon: <Sparkles size={24} />,
        desc: "Sacred ceremonies performed"
    },
    {
        id: 2,
        label: "Verified Priests",
        value: "108+",
        icon: <Award size={24} />,
        desc: "Vedic scholars in network"
    },
    {
        id: 3,
        label: "Happy Families",
        value: "2,500+",
        icon: <Users size={24} />,
        desc: "Trusted by households"
    },
    {
        id: 4,
        label: "Years of Service",
        value: "12+",
        icon: <Calendar size={24} />,
        desc: "Preserving Sanatana Dharma"
    }
];

const StatsBar = () => {
    return (
        <section className="stats-section">
            <div className="container">
                <div className="stats-grid">
                    {STATS.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="stat-item"
                        >
                            <div className="icon-wrapper">
                                {stat.icon}
                            </div>
                            <div className="stat-content">
                                <h3 className="stat-value">{stat.value}</h3>
                                <p className="stat-label">{stat.label}</p>
                                <p className="stat-desc">{stat.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .stats-section {
                    padding: 4rem 0;
                    background: var(--color-surface);
                    border-top: 1px solid var(--color-border);
                    border-bottom: 1px solid var(--color-border);
                    margin-bottom: 4rem; /* Give space after it */
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 2rem;
                    text-align: center;
                }

                .stat-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 1rem;
                }

                .icon-wrapper {
                    width: 60px;
                    height: 60px;
                    background: rgba(212, 128, 29, 0.08); /* Saffron tint */
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-primary);
                    margin-bottom: 1rem;
                }

                .stat-value {
                    font-size: 2.5rem;
                    font-weight: 700;
                    color: var(--color-text-main);
                    font-family: var(--font-family-serif);
                    margin-bottom: 0.25rem;
                }

                .stat-label {
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: var(--color-primary);
                    margin-bottom: 0.5rem;
                }

                .stat-desc {
                    font-size: 0.9rem;
                    color: var(--color-text-muted);
                }

                @media (max-width: 768px) {
                    .stats-section {
                        padding: 3rem 0;
                    }
                    .stat-value {
                        font-size: 2rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default StatsBar;
