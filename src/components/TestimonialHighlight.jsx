import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TestimonialHighlight = () => {
    return (
        <section className="testimonial-section">
            <div className="container text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="testimonial-card"
                >
                    <Quote size={40} className="quote-icon" />

                    <blockquote className="testimonial-text">
                        "We were anxious about finding a knowledgeable priest for our Griha Pravesh.
                        Vedavahini connected us with Pandit Sharma, whose devotion and explanation of every ritual made our house feel truly like a home.
                        It was a divine experience."
                    </blockquote>

                    <div className="testimonial-author">
                        <img
                            src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=100&h=100"
                            alt="Rajesh & Meera K."
                            className="author-image"
                        />
                        <div className="author-info">
                            <cite>Rajesh & Meera K.</cite>
                            <span className="ritual-tag">Griha Pravesh • Mumbai</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
                .testimonial-section {
                    padding: var(--spacing-2xl) 0;
                    background-color: var(--color-background-alt);
                    background-image: radial-gradient(circle at center, rgba(212, 128, 29, 0.03) 0%, transparent 70%);
                }

                .testimonial-card {
                    max-width: 800px;
                    margin: 0 auto;
                    position: relative;
                    padding: var(--spacing-lg);
                }

                .quote-icon {
                    color: var(--color-primary);
                    opacity: 0.4;
                    margin-bottom: var(--spacing-md);
                }

                .testimonial-text {
                    font-family: var(--font-family-serif);
                    font-size: 1.75rem;
                    line-height: 1.4;
                    color: var(--color-text-main);
                    margin-bottom: var(--spacing-lg);
                    font-style: italic;
                }

                .testimonial-author {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                }

                .author-image {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    object-fit: cover;
                    border: 2px solid var(--color-border);
                }

                .author-info {
                    text-align: left;
                }

                cite {
                    display: block;
                    font-weight: 600;
                    font-style: normal;
                    font-size: 1.1rem;
                    color: var(--color-text-main);
                }

                .ritual-tag {
                    color: var(--color-text-muted);
                    font-size: 0.9rem;
                    letter-spacing: 0.02em;
                }

                @media (max-width: 768px) {
                    .testimonial-text {
                        font-size: 1.25rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default TestimonialHighlight;
