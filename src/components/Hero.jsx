import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Diya } from './SacredIcons';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hero-badge"
                    >
                        <Diya size={16} className="text-sacred" />
                        <span>Verified Vedic Priests</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hero-title"
                    >
                        Invite <span className="text-highlight">Sacred Blessings</span> <br />
                        Into Your Home
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hero-subtitle"
                    >
                        Bridging timeless traditions with modern convenience.
                        Book verified Vedic priests for your home rituals with dignity, trust, and spiritual authenticity.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="hero-actions"
                    >
                        <button className="btn btn-primary">
                            Begin Your Journey
                            <ArrowRight size={20} style={{ marginLeft: '12px' }} />
                        </button>
                        <a href="/how-it-works" className="btn btn-outline" style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>
                            How It Works
                        </a>
                    </motion.div>
                </div>
            </div>

            <style>{`
                .hero-section {
                    /* Breath-giving space */
                    padding: var(--spacing-2xl) 0;
                    min-height: 90vh;
                    display: flex;
                    align-items: center;
                    /* Sacred Glow Gradient */
                    background: radial-gradient(60% 60% at 50% 40%, rgba(212, 128, 29, 0.06) 0%, transparent 100%),
                                radial-gradient(40% 40% at 80% 80%, rgba(125, 90, 59, 0.05) 0%, transparent 100%);
                    position: relative;
                }

                .hero-content {
                    max-width: 900px;
                    margin: 0 auto;
                    text-align: center;
                }

                .hero-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 8px 20px;
                    background: rgba(232, 213, 196, 0.3);
                    border-radius: 999px;
                    font-size: 0.95rem;
                    color: var(--color-accent);
                    font-weight: 500;
                    margin-bottom: var(--spacing-md);
                    border: 1px solid rgba(125, 90, 59, 0.15);
                    letter-spacing: 0.02em;
                }

                .hero-title {
                    font-size: 4.5rem; /* Larger, breathing */
                    line-height: 1.1;
                    margin-bottom: var(--spacing-md);
                    color: var(--color-text-main);
                    letter-spacing: -0.02em;
                }
                
                .hero-subtitle {
                    font-size: 1.35rem; /* Readable, comfortable */
                    color: var(--color-text-muted);
                    margin-bottom: var(--spacing-lg); /* Generous space before actions */
                    max-width: 680px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .hero-actions {
                    display: flex;
                    gap: var(--spacing-md);
                    justify-content: center;
                }

                @media (max-width: 768px) {
                    .hero-title {
                        font-size: 3rem;
                    }
                    .hero-section {
                        padding: var(--spacing-xl) 0;
                        min-height: 80vh;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
