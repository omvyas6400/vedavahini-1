import React from 'react';
import { motion } from 'framer-motion';
import { ScrollText, ArrowRight } from 'lucide-react';
import { Namaskar, Bell } from './SacredIcons';

const steps = [
    {
        id: 1,
        icon: <ScrollText size={32} />, // Keeping ScrollText as it fits
        title: "Choose Ritual",
        desc: "Select from traditional Vedic ceremonies or let our calendar guide you."
    },
    {
        id: 2,
        icon: <Namaskar size={32} />,
        title: "Select Priest",
        desc: "Browse verified priest profiles by language, experience, and specialty."
    },
    {
        id: 3,
        icon: <Bell size={32} />,
        title: "Confirm & Pray",
        desc: "Secure your date. We coordinate everything for a divine experience."
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works">
            <div className="container">
                <div className="sheet-layer">
                    <div className="section-header text-center mb-12">
                        <h2 className="text-sacred">How It Works</h2>
                        <p className="subtitle">Your path to a sacred ceremony in three simple steps.</p>
                    </div>

                    <div className="steps-container">
                        <div className="connector-line"></div>
                        {steps.map((step, index) => (
                            <div key={index} className="step-item">
                                <motion.div
                                    className="step-icon-circle"
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                >
                                    {step.icon}
                                    <div className="step-number">{step.id}</div>
                                </motion.div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-desc">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .how-it-works {
                    padding: var(--spacing-sm) 0;
                }

                .subtitle {
                    color: var(--color-text-muted);
                }

                .steps-container {
                    display: flex;
                    justify-content: space-between;
                    max-width: 900px;
                    margin: 0 auto;
                    position: relative;
                    padding-top: var(--spacing-sm);
                }

                @media (max-width: 768px) {
                    .steps-container {
                        flex-direction: column;
                        gap: var(--spacing-lg);
                        align-items: center;
                    }
                    .connector-line { display: none; }
                }

                @media (min-width: 769px) {
                    .connector-line {
                        position: absolute;
                        top: 40px; /* Center of circle approx */
                        left: 100px;
                        right: 100px;
                        height: 2px;
                        background: #E8D5C4;
                        z-index: 0;
                        border-top: 1px dashed var(--color-primary);
                        opacity: 0.3;
                    }
                }

                .step-item {
                    position: relative;
                    z-index: 1;
                    text-align: center;
                    flex: 1;
                    padding: 0 var(--spacing-sm);
                }

                .step-icon-circle {
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    background: var(--color-surface);
                    border: 2px solid var(--color-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto var(--spacing-sm);
                    color: var(--color-primary);
                    box-shadow: var(--shadow-sm);
                    position: relative;
                }

                .step-number {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    width: 24px;
                    height: 24px;
                    background: var(--color-accent);
                    color: white;
                    border-radius: 50%;
                    font-size: 0.8rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                }

                .step-title {
                    font-size: 1.25rem;
                    margin-bottom: 0.5rem;
                    color: var(--color-text-main);
                }

                .step-desc {
                    font-size: 0.95rem;
                    color: var(--color-text-muted);
                    line-height: 1.5;
                }
            `}</style>
        </section>
    );
};

export default HowItWorks;
