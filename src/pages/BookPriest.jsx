import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Calendar, User, Check, Sparkles, Home, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// Using standard Lucide icons for now, can swap for SacredIcons later
import { Kalash, Namaskar, Diya, Om } from '../components/SacredIcons';
import StepIndicator from '../components/StepIndicator';
import RitualCard from '../components/RitualCard';
import CalendarPicker from '../components/booking/CalendarPicker';

const rituals = [
    { id: 'satyanarayan', name: 'Satyanarayan Katha', duration: '2 - 3 Hrs', icon: <Om size={24} /> },
    { id: 'griha-pravesh', name: 'Griha Pravesh', duration: '3 - 4 Hrs', icon: <Kalash size={24} /> },
    { id: 'ganesh', name: 'Ganesh Pooja', duration: '1 Hr', icon: <Diya size={24} /> },
    { id: 'rudrabhishek', name: 'Rudrabhishek', duration: '2 Hrs', icon: <Namaskar size={24} /> },
    { id: 'navagraha', name: 'Navagraha Shanti', duration: '2 - 3 Hrs', icon: <Sparkles size={24} /> },
    { id: 'saraswati', name: 'Saraswati Pooja', duration: '1.5 Hrs', icon: <Om size={24} /> },
];

const BookPriest = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        ritual: null,
        date: null,
        time: null,
        priest: null,
    });

    const handleRitualSelect = (ritual) => {
        setBookingData({ ...bookingData, ritual });
        setStep(2);
    };

    return (
        <div className="page-container book-priest-page">
            <div className="container">
                <header className="page-header text-center mb-12">
                    <h1 className="text-sacred">Book a Vedic Priest</h1>
                    <p className="subtitle">Guided Booking • Step {step} of 4</p>

                    {/* Progress Indicator */}
                    <StepIndicator currentStep={step} totalSteps={4} />
                </header>

                <div className="booking-layout">
                    {/* Main Content Area */}
                    <div className="booking-content sheet-layer">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="step-container"
                                >
                                    <h2>Select Ritual</h2>
                                    <p className="step-desc">Choose the sacred ceremony you wish to perform.</p>

                                    <div className="ritual-grid">
                                        {rituals.map((ritual) => (
                                            <RitualCard
                                                key={ritual.id}
                                                type="select"
                                                title={ritual.name}
                                                duration={ritual.duration}
                                                icon={ritual.icon}
                                                selected={bookingData.ritual?.id === ritual.id}
                                                onSelect={() => handleRitualSelect(ritual)}
                                            />
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="step-container"
                                >
                                    <h2>Choose Date & Time</h2>
                                    <p className="step-desc">Select an auspicious timing for your ritual.</p>

                                    <CalendarPicker
                                        selectedDate={bookingData.date}
                                        selectedTime={bookingData.time}
                                        onDateSelect={(d) => setBookingData({ ...bookingData, date: d })}
                                        onTimeSelect={(t) => setBookingData({ ...bookingData, time: t })}
                                    />

                                    <div className="step-actions mt-6">
                                        <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                                        <div className="button-group-validation">
                                            <Button
                                                onClick={() => setStep(3)}
                                                disabled={!bookingData.date || !bookingData.time}
                                            >
                                                Find Available Priests <ArrowRight size={18} />
                                            </Button>
                                            {(!bookingData.date || !bookingData.time) && (
                                                <span className="validation-msg inline">Please select a date and time to proceed.</span>
                                            )}
                                        </div>
                                    </div>
                                    <style>{`
                                        .button-group-validation {
                                            display: flex;
                                            flex-direction: column;
                                            gap: 0.5rem;
                                            align-items: flex-end;
                                        }
                                        .validation-msg {
                                            font-size: 0.85rem;
                                            color: var(--color-text-muted);
                                            font-style: italic;
                                        }
                                        .validation-msg.inline {
                                            margin-top: 0.25rem;
                                        }
                                    `}</style>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="step-container"
                                >
                                    <h2>Select Priest</h2>
                                    <p className="step-desc">Choose a verified priest for your ceremony.</p>

                                    {/* Logic to simulate empty state if needed. Using mock list for now but structured to show empty state. */}
                                    {false ? ( // Change 'false' to !priests.length in real app
                                        <EmptyState
                                            icon="search"
                                            title="No Priests Available"
                                            message="We're sorry, no priests serve this area on your selected date. Try choosing a different date or checking nearby locations."
                                            actionLabel="Change Date"
                                            onAction={() => setStep(2)}
                                        />
                                    ) : (
                                        <div className="priest-list">
                                            {[1, 2, 3].map((pId) => (
                                                <div
                                                    key={pId}
                                                    className={`priest-card-select ${bookingData.priest?.id === pId ? 'selected' : ''}`}
                                                    onClick={() => setBookingData({ ...bookingData, priest: { id: pId, name: pId === 1 ? 'Pandit A. Sharma' : pId === 2 ? 'Pandit V. Rao' : 'Pandit S. Mishra', lang: 'Hindi, Sanskrit' } })}
                                                >
                                                    <div className="priest-avatar">
                                                        <User size={24} />
                                                    </div>
                                                    <div className="priest-info-select">
                                                        <h4>{pId === 1 ? 'Pandit A. Sharma' : pId === 2 ? 'Pandit V. Rao' : 'Pandit S. Mishra'}</h4>
                                                        <p className="lang">Languages: Hindi, Sanskrit, English</p>
                                                        <div className="rating">★ 4.9 (120+ Poojas)</div>
                                                    </div>
                                                    <div className="select-radio">
                                                        {bookingData.priest?.id === pId && <div className="radio-inner"></div>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="step-actions">
                                        <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                                        <Button
                                            disabled={!bookingData.priest}
                                            onClick={() => setStep(4)}
                                        >
                                            Review Your Details <ArrowRight size={18} />
                                        </Button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div
                                    key="step4"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="step-container"
                                >
                                    <h2>Confirm Booking</h2>
                                    <p className="step-desc">Review your booking details.</p>

                                    <div className="review-box">
                                        <div className="review-row">
                                            <span className="label">Service</span>
                                            <span className="val">{bookingData.ritual?.name}</span>
                                        </div>
                                        <div className="review-row">
                                            <span className="label">Date & Time</span>
                                            <span className="val">{bookingData.date} at {bookingData.time}</span>
                                        </div>
                                        <div className="review-row">
                                            <span className="label">Priest</span>
                                            <span className="val">{bookingData.priest?.name}</span>
                                        </div>
                                        <div className="review-row">
                                            <span className="label">Location</span>
                                            <span className="val">Home Address (To be added)</span>
                                        </div>
                                        <div className="total-row">
                                            <span>Total Dakshina</span>
                                            <span className="price">₹ 2,100</span>
                                        </div>
                                    </div>

                                    <label className="checkbox-label">
                                        <input type="checkbox" defaultChecked />
                                        <span>I agree to the terms and conditions</span>
                                    </label>

                                    <div className="step-actions">
                                        <button className="btn btn-outline" onClick={() => setStep(3)}>Back</button>
                                        <button className="btn btn-primary" onClick={() => navigate('/booking-success')}>
                                            Confirm Booking
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Sidebar Summary */}
                    <div className="booking-sidebar">
                        <div className="sidebar-card">
                            <h3>Booking Summary</h3>
                            <div className="summary-item">
                                <span className="label">Ritual</span>
                                <span className="value">{bookingData.ritual ? bookingData.ritual.name : '-'}</span>
                            </div>
                            <div className="summary-item">
                                <span className="label">Date</span>
                                <span className="value">{bookingData.date ? bookingData.date : '-'}</span>
                            </div>
                            <div className="summary-item">
                                <span className="label">Priest</span>
                                <span className="value">{bookingData.priest ? bookingData.priest.name : '-'}</span>
                            </div>

                            <div className="sidebar-footer">
                                <div className="trust-badge">
                                    <span className="badge-icon">🛡️</span>
                                    <span>Verified Priests Only</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </div >

            <style>{`
                .book-priest-page {
                    padding: 100px 0 var(--spacing-xl); /* Top padding for fixed header */
                    background-color: var(--color-background);
                }

                .ritual-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: var(--spacing-md);
                }

                /* Sidebar */
                .sidebar-card {
                    background: var(--color-surface);
                    padding: var(--spacing-md);
                    border-radius: var(--radius-md);
                    border: 1px solid var(--color-border);
                    position: sticky;
                    top: 100px; /* Below header */
                    box-shadow: var(--shadow-sm);
                }

                .sidebar-card h3 {
                    font-size: 1.25rem;
                    border-bottom: 1px solid var(--color-border);
                    padding-bottom: 0.75rem;
                    margin-bottom: 1rem;
                }

                .summary-item {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 0.75rem;
                    font-size: 0.95rem;
                }

                .summary-item .label {
                    color: var(--color-text-muted);
                }

                .summary-item .value {
                    font-weight: 500;
                    color: var(--color-text-main);
                    text-align: right;
                }
                
                .sidebar-footer {
                    margin-top: 2rem;
                    padding-top: 1rem;
                    border-top: 1px solid var(--color-border);
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                    text-align: center;
                }

                .step-actions {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 2rem;
                    padding-top: 1rem;
                    border-top: 1px solid var(--color-border);
                }

                /* Calendar Styles */
                .date-time-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-md);
                    margin-bottom: var(--spacing-md);
                }

                .cal-grid {
                    display: grid;
                    grid-template-columns: repeat(7, 1fr);
                    gap: 8px;
                    margin-top: 10px;
                }

                .cal-date {
                    aspect-ratio: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid var(--color-border);
                    background: white;
                    border-radius: 4px;
                    position: relative;
                }

                .cal-date.auspicious {
                    background-color: rgba(253, 185, 19, 0.1);
                    border-color: rgba(253, 185, 19, 0.3);
                }

                .cal-date.selected {
                    background-color: var(--color-primary);
                    color: white;
                }

                .auspicious-dot {
                    width: 4px;
                    height: 4px;
                    background: var(--color-primary);
                    border-radius: 50%;
                    position: absolute;
                    bottom: 4px;
                }

                .time-slots {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .time-slot {
                    padding: 10px;
                    border: 1px solid var(--color-border);
                    border-radius: 4px;
                    background: white;
                    text-align: left;
                }

                .time-slot.selected {
                    border-color: var(--color-primary);
                    background: rgba(212, 128, 29, 0.05);
                    color: var(--color-primary);
                    font-weight: 500;
                }

                /* Priest Selection */
                .priest-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                }

                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 1rem;
                    cursor: pointer;
                }

                .summary-box {
                    padding: 1.5rem;
                    margin-bottom: 2rem;
                    background: #fff;
                }

                @media (max-width: 768px) {
                    .step-actions {
                        position: fixed;
                        bottom: 0;
                        left: 0;
                        width: 100%;
                        background: white;
                        padding: 1rem;
                        box-shadow: 0 -4px 10px rgba(0,0,0,0.1);
                        z-index: 100;
                        display: flex;
                        gap: 1rem;
                        justify-content: space-between;
                    }

                    /* Add padding to bottom of container so content isn't hidden behind fixed buttons */
                    .booking-step-container {
                        padding-bottom: 80px;
                    }
                    
                    .summary-box {
                        padding: 1rem;
                    }
                }

                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                    color: var(--color-text-muted);
                }

                .samagri-toggle-row {
                    background: rgba(46, 125, 50, 0.05); /* Greenish tint for 'Good choice' */
                    border: 1px solid rgba(46, 125, 50, 0.2);
                    padding: 1rem;
                    border-radius: var(--radius-sm);
                    margin-bottom: 1rem;
                }

                .checkbox-container {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    cursor: pointer;
                    position: relative;
                }

                .checkbox-container input {
                    position: absolute;
                    opacity: 0;
                    cursor: pointer;
                }

                .checkmark {
                    height: 20px;
                    width: 20px;
                    background-color: white;
                    border: 2px solid var(--color-primary);
                    border-radius: 4px;
                    display: inline-block;
                    flex-shrink: 0;
                    margin-top: 2px;
                }

                .checkbox-container input:checked ~ .checkmark {
                    background-color: var(--color-primary);
                }

                .toggle-text {
                    display: flex;
                    flex-direction: column;
                }
                
                .toggle-text .main-text {
                    font-weight: 600;
                    color: var(--color-text-main);
                }
                
                .toggle-text .sub-text {
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                }

                .summary-total {
                    display: flex;
                    justify-content: space-between;
                    font-size: 1.25rem;
                    font-weight: bold;
                    color: var(--color-primary);
                    border-top: 1px dashed var(--color-border);
                    padding-top: 1rem;
                    margin-top: 1rem;
                }

                @media (max-width: 900px) {
                    .booking-layout {
                        grid-template-columns: 1fr;
                    }
                    .booking-sidebar {
                        order: -1; /* Show summary on top or hide it? Maybe top is better for context */
                        margin-bottom: var(--spacing-md);
                    }
                    .sidebar-card {
                        position: static;
                    }
                    .date-time-grid { grid-template-columns: 1fr; }
                }
            `}</style>
        </div >
    );
};

export default BookPriest;
