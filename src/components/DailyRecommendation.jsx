import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Kalash } from './SacredIcons';

const DailyRecommendation = () => {
    // Mock Logic for Daily Recommendation
    const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

    // In a real app, this would fetch from a Panchang API
    const recDetails = {
        tithi: "Shukla Paksha Dashami",
        nakshatra: "Rohini Nakshatra",
        ritual: "Maha Mrityunjaya Jaap",
        desc: "Today's alignment favors health and longevity. Performing this Jaap brings divine protection and peace of mind."
    };

    return (
        <section className="daily-recommendation">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="recommendation-box"
                >
                    <div className="rec-header">
                        <Calendar size={20} className="text-sacred" />
                        <span className="date-text">{today} • Shukla Paksha Dashami</span>
                    </div>

                    <div className="rec-content">
                        <div className="icon-column">
                            <div className="rec-icon-circle">
                                <Kalash size={28} />
                            </div>
                        </div>

                        <div className="text-column">
                            <span className="sub-label">Today's Suggestion • {recDetails.tithi}</span>
                            <h3>{recDetails.ritual}</h3>
                            <p>
                                {recDetails.desc}
                            </p>
                            <div className="mini-panchang">
                                <span className="p-tag">{recDetails.nakshatra}</span>
                                <span className="p-tag">Abhijit Muhurat: 11:45 AM</span>
                            </div>
                        </div>

                        <div className="action-column">
                            <button className="btn btn-outline small-btn">
                                Book Now <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
                .daily-recommendation {
                    padding: var(--spacing-sm) 0;
                }

                .recommendation-box {
                    background: linear-gradient(135deg, rgba(253, 185, 19, 0.1) 0%, rgba(255, 255, 255, 0.8) 100%);
                    border: 1px solid var(--color-primary);
                    border-radius: var(--radius-md);
                    padding: var(--spacing-md);
                    max-width: 900px;
                    margin: 0 auto;
                    box-shadow: var(--shadow-sm);
                    position: relative;
                    overflow: hidden;
                }

                .recommendation-box::before {
                    /* Mandala flourish in background */
                    content: "";
                    position: absolute;
                    top: -50px;
                    right: -50px;
                    width: 150px;
                    height: 150px;
                    border-radius: 50%;
                    border: 1px dashed var(--color-primary);
                    opacity: 0.15;
                    pointer-events: none;
                }

                .rec-header {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: var(--spacing-sm);
                    padding-bottom: var(--spacing-xs);
                    border-bottom: 1px solid rgba(212, 128, 29, 0.2);
                    font-size: 0.95rem;
                    color: var(--color-text-muted);
                    font-weight: 500;
                }

                .rec-content {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                }

                .rec-icon-circle {
                    width: 60px;
                    height: 60px;
                    background: var(--color-surface);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-primary);
                    box-shadow: var(--shadow-sm);
                }

                .text-column {
                    flex: 1;
                }

                .sub-label {
                    text-transform: uppercase;
                    font-size: 0.75rem;
                    letter-spacing: 0.1em;
                    color: var(--color-primary);
                    font-weight: 700;
                    display: block;
                    margin-bottom: 4px;
                }

                .text-column h3 {
                    margin-bottom: 0.5rem;
                    font-size: 1.5rem;
                }

                .text-column p {
                    font-size: 0.95rem;
                    color: var(--color-text-muted);
                    line-height: 1.5;
                .mini-panchang {
                    display: flex;
                    gap: 8px;
                    margin-top: 0.75rem;
                }
                
                .p-tag {
                    font-size: 0.75rem;
                    background: rgba(212, 128, 29, 0.1);
                    color: var(--color-primary);
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-weight: 600;
                }

                .small-btn {
                    padding: 0.5rem 1rem;
                    font-size: 0.9rem;
                    background: var(--color-surface);
                }

                @media (max-width: 768px) {
                    .rec-content {
                        flex-direction: column;
                        text-align: center;
                        gap: var(--spacing-sm);
                    }
                    
                    .action-column {
                        width: 100%;
                    }
                    
                    .small-btn {
                        width: 100%;
                        justify-content: center;
                    }
                }
            `}</style>
        </section>
    );
};

export default DailyRecommendation;
