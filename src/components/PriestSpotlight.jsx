import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, MapPin } from 'lucide-react';
import { Namaskar } from './SacredIcons';

const PriestSpotlight = () => {
    return (
        <section className="priest-spotlight">
            <div className="container">
                <div className="sheet-layer spotlight-container">
                    <div className="spotlight-content">
                        <div className="spotlight-badge">
                            <Namaskar size={16} />
                            <span>Featured Priest of the Month</span>
                        </div>

                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-sacred"
                        >
                            Pandit A. Sharma
                        </motion.h2>

                        <div className="priest-stats">
                            <div className="stat">
                                <Award size={18} className="text-highlight" />
                                <span>25+ Years Experience</span>
                            </div>
                            <div className="stat">
                                <Star size={18} className="text-highlight" />
                                <span>4.9/5 Rating (1200+ Poojas)</span>
                            </div>
                            <div className="stat">
                                <MapPin size={18} className="text-highlight" />
                                <span>Based in Varanasi</span>
                            </div>
                        </div>

                        <p className="priest-bio">
                            Specializing in Rig Vedic rituals and Griha Pravesh ceremonies.
                            Pandit Sharma carries a lineage of 5 generations of priesthood.
                            His calm demeanor and detailed explanation of mantras make every ceremony deeply spiritual and understandable.
                        </p>

                        <div className="specialties">
                            <span className="tag">Griha Pravesh</span>
                            <span className="tag">Satyanarayan Katha</span>
                            <span className="tag">Vedic Astrology</span>
                        </div>

                        <button className="btn btn-primary mt-6">
                            View Profile & Availability
                        </button>
                    </div>

                    <div className="spotlight-image-wrapper">
                        <div className="image-frame-decoration"></div>
                        <img
                            src="https://images.unsplash.com/photo-1545620803-a20d22223bb0?q=80&w=600&auto=format&fit=crop"
                            alt="Pandit A. Sharma"
                            className="priest-image"
                        />
                    </div>
                </div>
            </div>

            <style>{`
                .priest-spotlight {
                    padding: var(--spacing-sm) 0;
                }

                .spotlight-container {
                    display: grid;
                    grid-template-columns: 1.2fr 0.8fr;
                    gap: var(--spacing-lg);
                    align-items: center;
                    overflow: visible; /* Allow decorative elements */
                }

                .spotlight-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background: rgba(212, 128, 29, 0.1);
                    color: var(--color-primary);
                    padding: 6px 12px;
                    border-radius: var(--radius-sm);
                    font-size: 0.9rem;
                    font-weight: 600;
                    margin-bottom: var(--spacing-sm);
                }

                .spotlight-content h2 {
                    font-size: 2.5rem;
                    margin-bottom: var(--spacing-sm);
                }

                .priest-stats {
                    display: flex;
                    flex-wrap: wrap;
                    gap: var(--spacing-md);
                    margin-bottom: var(--spacing-md);
                    font-size: 0.95rem;
                    color: var(--color-text-main);
                }

                .stat {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }

                .priest-bio {
                    color: var(--color-text-muted);
                    line-height: 1.8;
                    font-size: 1.05rem;
                    margin-bottom: var(--spacing-md);
                    max-width: 600px;
                }

                .specialties {
                    display: flex;
                    gap: 0.75rem;
                    flex-wrap: wrap;
                }

                .tag {
                    background: var(--color-background);
                    border: 1px solid var(--color-border);
                    padding: 4px 12px;
                    border-radius: var(--radius-sm);
                    font-size: 0.9rem;
                    color: var(--color-text-muted);
                }

                .mt-6 { margin-top: 1.5rem; }

                .spotlight-image-wrapper {
                    position: relative;
                    height: 100%;
                    min-height: 400px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .priest-image {
                    width: 100%;
                    height: 100%;
                    max-height: 450px;
                    object-fit: cover;
                    border-radius: var(--radius-md);
                    position: relative;
                    z-index: 1;
                    box-shadow: var(--shadow-md);
                }

                .image-frame-decoration {
                    position: absolute;
                    top: -20px;
                    right: -20px;
                    bottom: -20px;
                    left: 20px;
                    border: 2px solid var(--color-primary);
                    opacity: 0.2;
                    border-radius: var(--radius-md);
                    z-index: 0;
                }

                @media (max-width: 900px) {
                    .spotlight-container {
                        grid-template-columns: 1fr;
                        text-align: center;
                    }
                    
                    .priest-stats {
                        justify-content: center;
                    }
                    
                    .priest-bio {
                        margin: 0 auto var(--spacing-md);
                    }
                    
                    .specialties {
                        justify-content: center;
                    }

                    .spotlight-image-wrapper {
                        min-height: 300px;
                        order: -1; /* Image on top mobile */
                    }
                    
                    .image-frame-decoration {
                        left: -10px; right: -10px; top: 10px; bottom: 10px;
                    }
                }
            `}</style>
        </section>
    );
};

export default PriestSpotlight;
