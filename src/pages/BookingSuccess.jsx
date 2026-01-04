import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Printer, Home, ArrowRight, Download, Clock, User, Phone } from 'lucide-react';
import Button from '../components/ui/Button';
import { Om, Kalash } from '../components/SacredIcons';

const BookingSuccess = () => {
    // Mock booking data - in a real app this would come from state/context
    const bookingDetails = {
        scanId: "VDV-2026-8832",
        ritual: "Satyanarayan Katha",
        date: "October 26, 2026",
        time: "11:00 AM",
        priest: "Pandit A. Sharma",
        location: "Your Registered Home Address",
        amount: "₹ 2,100"
    };

    return (
        <div className="page-container success-page">
            <div className="container">
                <motion.div
                    className="success-card sheet-layer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="success-header">
                        <div className="icon-wrapper">
                            <CheckCircle size={48} className="success-icon" />
                        </div>
                        <h1 className="text-sacred">Your Ritual is Confirmed!</h1>
                        <p className="subtitle">May this sacred beginning bring peace and prosperity to your home.</p>
                        <div className="order-id">Booking ID: {bookingDetails.scanId}</div>
                    </div>

                    <div className="booking-summary-grid">
                        <div className="summary-section">
                            <h3>Booking Details</h3>
                            <div className="detail-row">
                                <span className="label"><Om size={16} /> Ritual</span>
                                <span className="value">{bookingDetails.ritual}</span>
                            </div>
                            <div className="detail-row">
                                <span className="label"><Calendar size={16} /> Date</span>
                                <span className="value">{bookingDetails.date}</span>
                            </div>
                            <div className="detail-row">
                                <span className="label"><Clock size={16} /> Time</span>
                                <span className="value">{bookingDetails.time}</span>
                            </div>
                            <div className="detail-row">
                                <span className="label"><User size={16} /> Priest</span>
                                <span className="value">{bookingDetails.priest}</span>
                            </div>
                            <div className="detail-row">
                                <span className="label"><Home size={16} /> Location</span>
                                <span className="value">{bookingDetails.location}</span>
                            </div>
                        </div>

                        <div className="timeline-section">
                            <h3>What Happens Next?</h3>
                            <div className="timeline">
                                <div className="timeline-item">
                                    <div className="t-icon active">1</div>
                                    <div className="t-content">
                                        <h4>Confirmation Email Sent</h4>
                                        <p>Check your inbox for the booking receipt.</p>
                                    </div>
                                </div>
                                <div className="timeline-item">
                                    <div className="t-icon">2</div>
                                    <div className="t-content">
                                        <h4>Preparation Checklist</h4>
                                        <p>We'll send a list of samagri and preparations 2 days prior.</p>
                                    </div>
                                </div>
                                <div className="timeline-item">
                                    <div className="t-icon">3</div>
                                    <div className="t-content">
                                        <h4>Priest Call</h4>
                                        <p>Panditji will call you 24 hours before to introduce himself.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <Button variant="outline" onClick={() => window.print()}>
                            <Printer size={18} /> Print Confirmation
                        </Button>
                        <Button variant="outline">
                            <Calendar size={18} /> Add to Calendar
                        </Button>
                        <Link to="/">
                            <Button variant="primary">
                                Return to Home <ArrowRight size={18} />
                            </Button>
                        </Link>
                    </div>

                    <div className="support-note">
                        <p>Need to make changes? <a href="/contact">Contact Support</a> or call +91 98765 43210</p>
                    </div>
                </motion.div>
            </div>

            <style>{`
                .success-page {
                    padding: 120px 0 var(--spacing-xl);
                    min-height: 80vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .success-card {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 3rem;
                    text-align: center;
                }

                .success-header {
                    margin-bottom: 3rem;
                }

                .icon-wrapper {
                    width: 80px;
                    height: 80px;
                    background: rgba(46, 125, 50, 0.1);
                    color: #2E7D32;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1.5rem;
                }

                .order-id {
                    margin-top: 1rem;
                    font-family: monospace;
                    background: var(--color-bg-secondary);
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 4px;
                    font-size: 0.9rem;
                    color: var(--color-text-muted);
                }

                .booking-summary-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 3rem;
                    text-align: left;
                    margin-bottom: 3rem;
                }

                .summary-section h3, .timeline-section h3 {
                    font-size: 1.25rem;
                    color: var(--color-text-main);
                    border-bottom: 1px solid var(--color-border);
                    padding-bottom: 0.75rem;
                    margin-bottom: 1.5rem;
                    font-family: var(--font-family-serif);
                }

                .detail-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                    font-size: 1rem;
                }

                .detail-row .label {
                    color: var(--color-text-muted);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .detail-row .value {
                    font-weight: 500;
                    color: var(--color-text-main);
                    text-align: right;
                }

                /* Timeline */
                .timeline {
                    position: relative;
                }

                .timeline-item {
                    display: flex;
                    gap: 1rem;
                    margin-bottom: 1.5rem;
                    position: relative;
                }

                .timeline-item:last-child {
                    margin-bottom: 0;
                }

                .t-icon {
                    width: 28px;
                    height: 28px;
                    background: var(--color-bg-secondary);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.85rem;
                    font-weight: bold;
                    color: var(--color-text-muted);
                    flex-shrink: 0;
                    z-index: 2;
                }

                .t-icon.active {
                    background: var(--color-primary);
                    color: white;
                }

                .timeline-item::after {
                    content: '';
                    position: absolute;
                    left: 13.5px; /* Center of icon */
                    top: 28px;
                    bottom: -1.5rem;
                    width: 1px;
                    background: var(--color-border);
                    z-index: 1;
                }

                .timeline-item:last-child::after {
                    display: none;
                }

                .t-content h4 {
                    font-size: 1rem;
                    margin-bottom: 0.25rem;
                    color: var(--color-text-main);
                }

                .t-content p {
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                }

                .action-buttons {
                    display: flex;
                    justify-content: center;
                    gap: 1rem;
                    margin-bottom: 2rem;
                    flex-wrap: wrap;
                }

                .support-note {
                    font-size: 0.9rem;
                    color: var(--color-text-muted);
                }

                .support-note a {
                    color: var(--color-primary);
                    text-decoration: underline;
                }

                @media (max-width: 768px) {
                    .booking-summary-grid {
                        grid-template-columns: 1fr;
                        gap: 2rem;
                    }
                    .success-card {
                        padding: 1.5rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default BookingSuccess;
