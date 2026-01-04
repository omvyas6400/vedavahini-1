import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Kalash, Namaskar, Diya } from '../components/SacredIcons';
import { ChevronDown, ChevronUp, Calendar, CheckCircle, ShieldCheck, CreditCard, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
    {
        id: 1,
        title: "Choose Your Ritual",
        desc: "Select from traditional Vedic ceremonies for your home, life event, or festival. Not sure? Our calendar suggests rituals for today.",
        icon: <Kalash size={48} />,
        color: "var(--color-primary)"
    },
    {
        id: 2,
        title: "Select Your Priest",
        desc: "Browse verified priests by language, experience, and specialty. Read their backgrounds and genuine testimonials.",
        icon: <Namaskar size={48} />,
        color: "#D4801D"
    },
    {
        id: 3,
        title: "Confirm & Prepare",
        desc: "Choose your date and timing. Optionally add pooja samagri. We'll coordinate everything with your selected priest.",
        icon: <Diya size={48} />,
        color: "#E65100"
    }
];

const FAQS = [
    {
        question: "How do you verify the priests?",
        answer: "Every priest on Vedavahini undergoes a rigorous 3-step verification process: 1) Identity & Background Check, 2) Vedic Knowledge Assessment by senior Acharyas, and 3) Reference checks from previous devotees."
    },
    {
        question: "What happens after I book?",
        answer: "You will receive an instant confirmation via WhatsApp and Email. Your assigned priest will call you within 24 hours to introduce themselves and discuss any specific requirements for the pooja."
    },
    {
        question: "Can I reschedule my booking?",
        answer: "Yes, you can reschedule up to 24 hours before the scheduled time without any penalty. We understand that plans can change."
    },
    {
        question: "Do I need to arrange the Pooja Samagri?",
        answer: "You have two options: 1) We can share a curated list for you to buy, or 2) You can opt for our 'All-Inclusive' package where the priest brings all necessary high-quality ingredients."
    },
    {
        question: "Is the payment secure?",
        answer: "Absolutely. We use industry-standard encryption for all payments. You can pay via UPI, Credit/Debit Card, or Net Banking. Funds are released to the priest only after the service is completed."
    }
];

const HowItWorks = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="page-container how-it-works-page">
            <div className="container">
                <header className="page-header text-center mb-16">
                    <h1 className="text-sacred">Your Path to Divine Blessings</h1>
                    <p className="subtitle">Simplifying the sacred, one step at a time.</p>
                </header>

                {/* 3-Step Visual Flow */}
                <div className="steps-wrapper mb-20">
                    <div className="steps-line"></div>
                    <div className="steps-grid">
                        {STEPS.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="step-card text-center"
                            >
                                <div className="step-icon-circle sheet-layer">
                                    {step.icon}
                                    <div className="step-number">{step.id}</div>
                                </div>
                                <h3 className="text-xl font-bold mb-3 mt-6">{step.title}</h3>
                                <p className="text-muted leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Break */}
                <div className="text-center mb-20">
                    <Link to="/book-priest" className="btn btn-primary large-btn shadow-lg hover:scale-105 transition-transform">
                        Start Your Booking
                    </Link>
                </div>

                {/* Clarity Grid */}
                <div className="sheet-layer mb-20 p-8 section-clarity">
                    <h2 className="text-center text-sacred text-2xl mb-10">We Handle The Details</h2>
                    <div className="clarity-grid">
                        <div className="clarity-item">
                            <ShieldCheck size={32} className="text-primary mb-4" />
                            <h4>Verified Pandits</h4>
                            <p>Only experienced and knowledge-tested priests.</p>
                        </div>
                        <div className="clarity-item">
                            <Calendar size={32} className="text-primary mb-4" />
                            <h4>Flexible Scheduling</h4>
                            <p>Book auspicious muhurats that suit your timeline.</p>
                        </div>
                        <div className="clarity-item">
                            <Home size={32} className="text-primary mb-4" />
                            <h4>Home Prep Guide</h4>
                            <p>We send you a simple guide to prepare your home.</p>
                        </div>
                        <div className="clarity-item">
                            <CreditCard size={32} className="text-primary mb-4" />
                            <h4>Secure Payments</h4>
                            <p>Safe transactions with transparent pricing.</p>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="faq-section max-w-3xl mx-auto">
                    <h2 className="text-center text-sacred text-2xl mb-10">Frequently Asked Questions</h2>
                    <div className="faq-list">
                        {FAQS.map((faq, index) => (
                            <div key={index} className="faq-item sheet-layer mb-4">
                                <button
                                    className="faq-question w-full flex justify-between items-center p-4 text-left font-semibold"
                                    onClick={() => toggleFaq(index)}
                                >
                                    {faq.question}
                                    {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openFaq === index ? "auto" : 0, opacity: openFaq === index ? 1 : 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="faq-answer p-4 pt-0 text-muted leading-relaxed border-t border-dashed border-gray-200 mt-2">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <style>{`
                .how-it-works-page {
                    padding: 120px 0 var(--spacing-xl);
                }

                .steps-wrapper {
                    position: relative;
                }
                
                /* Connecting Line (Desktop) */
                .steps-line {
                    position: absolute;
                    top: 50px;
                    left: 15%;
                    right: 15%;
                    height: 2px;
                    background: repeating-linear-gradient(to right, var(--color-primary) 0, var(--color-primary) 10px, transparent 10px, transparent 20px);
                    z-index: 0;
                    opacity: 0.5;
                }

                .steps-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: var(--spacing-lg);
                    position: relative;
                    z-index: 1;
                }

                .step-icon-circle {
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto;
                    position: relative;
                    background: white;
                    border: 2px solid var(--color-primary-light);
                }

                .step-number {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    width: 30px;
                    height: 30px;
                    background: var(--color-primary);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 0.9rem;
                    border: 2px solid white;
                }

                .clarity-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                    text-align: center;
                }

                .clarity-item h4 {
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                    color: var(--color-text-main);
                }
                
                .clarity-item p {
                    font-size: 0.9rem;
                    color: var(--color-text-muted);
                }

                .large-btn {
                    padding: 1rem 3rem;
                    font-size: 1.1rem;
                }

                @media (max-width: 768px) {
                    .steps-grid {
                        grid-template-columns: 1fr;
                        gap: 3rem;
                    }
                    .steps-line {
                        display: none;
                    }
                }
             `}</style>
        </div>
    );
};

export default HowItWorks;
