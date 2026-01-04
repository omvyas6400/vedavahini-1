import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Calendar } from 'lucide-react';

const rituals = [
    {
        nameEn: "Satyanarayan Katha",
        nameSa: "सत्यनारायण पूजा",
        duration: "1.5 - 2 Hours",
        description: "Invoke peace and prosperity with this auspicious narrative pooja.",
    },
    {
        nameEn: "Griha Pravesh",
        nameSa: "गृह प्रवेश",
        duration: "3 - 4 Hours",
        description: "Bless your new home with positive energy and divine protection.",
    },
    {
        nameEn: "Ganesh Pooja",
        nameSa: "गणेश पूजा",
        duration: "45 Mins - 1 Hour",
        description: "Remove obstacles and begin new ventures with Lord Ganesha's blessings.",
    },
    {
        nameEn: "Navagraha Havan",
        nameSa: "नवग्रह हवन",
        duration: "2 - 3 Hours",
        description: "Pacify the nine planets and bring balance to your life journey.",
    }
];

const FeaturedPoojas = () => {
    return (
        <section className="featured-section">
            <div className="container">
                <div className="sheet-layer">
                    <div className="section-header text-center mb-12">
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            Popular <span className="text-highlight">Sacred Rituals</span>
                        </motion.h2>
                        <p className="section-subtitle">
                            Begin your spiritual journey with our most sought-after ceremonies.
                        </p>
                    </div>

                    <div className="pooja-grid">
                        {rituals.map((ritual, index) => (
                            <motion.div
                                key={index}
                                className="pooja-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="pooja-content">
                                    <span className="pooja-name-sa">{ritual.nameSa}</span>
                                    <h3 className="pooja-name-en">{ritual.nameEn}</h3>

                                    <div className="pooja-details">
                                        <div className="detail-item">
                                            <Calendar size={14} className="icon" />
                                            <span>{ritual.duration}</span>
                                        </div>
                                        <div className="detail-item">
                                            <Star size={14} className="icon" />
                                            <span>Verified Priests</span>
                                        </div>
                                    </div>

                                    <p className="pooja-desc">{ritual.description}</p>

                                    <button className="btn-link">
                                        View Details <ArrowRight size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <button className="btn btn-outline">
                            View All Services
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .featured-section {
                    padding: var(--spacing-sm) 0;
                }

                /* Grid inside the sheet */
                .pooja-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: var(--spacing-lg);
                }

                .pooja-card {
                    /* Individual cards inside the sheet don't need heavy shadows, 
                       they are part of the page content */
                    background: transparent; 
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    transition: all 0.3s ease;
                    position: relative;
                }

                /* Slight hover lift for interactions */
                .pooja-card:hover {
                    box-shadow: var(--shadow-sm);
                    transform: translateY(-2px);
                    border-color: var(--color-primary);
                    background: rgba(255, 255, 255, 0.5);
                }

                .pooja-content {
                    padding: var(--spacing-lg) var(--spacing-md);
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }

                .pooja-name-sa {
                    font-family: var(--font-family-serif);
                    color: var(--color-primary);
                    font-size: 1.1rem;
                    margin-bottom: 0.25rem;
                    opacity: 0.9;
                }

                .pooja-name-en {
                    font-size: 1.5rem;
                    color: var(--color-text-main);
                    margin-bottom: var(--spacing-sm);
                }

                .pooja-details {
                    display: flex;
                    gap: 1rem;
                    margin-bottom: var(--spacing-sm);
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                }

                .detail-item {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }

                .pooja-desc {
                    font-size: 0.95rem;
                    color: var(--color-text-muted);
                    margin-bottom: var(--spacing-md);
                    line-height: 1.6;
                    flex-grow: 1; 
                }

                .btn-link {
                    background: none;
                    border: none;
                    color: var(--color-primary);
                    font-weight: 600;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 0;
                    font-size: 0.95rem;
                }
                
                .btn-link:hover {
                    color: var(--color-primary-light);
                    gap: 10px;
                }

                .section-subtitle {
                    color: var(--color-text-muted);
                    max-width: 600px;
                    margin: 0 auto;
                }
                
                .mt-12 { margin-top: 3rem; }
            `}</style>
        </section>
    );
};

export default FeaturedPoojas;
