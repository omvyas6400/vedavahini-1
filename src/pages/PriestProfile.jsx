import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Award, MapPin, CheckCircle, Calendar, Clock, User, ShieldCheck, Sparkles } from 'lucide-react';
import { Namaskar, Om, Kalash } from '../components/SacredIcons';

// Mock Data (would typically come from an API based on ID)
const PRIEST_DETAILS = {
    1: {
        name: 'Pandit A. Sharma',
        image: 'https://images.unsplash.com/photo-1545620803-a20d22223bb0?q=80&w=800&auto=format&fit=crop',
        experience: '25 Years',
        location: 'Varanasi',
        languages: ['Hindi', 'Sanskrit', 'English'],
        rating: 4.9,
        reviews: 124,
        verified: true,
        bgChecked: true,
        rituals: ['Griha Pravesh', 'Satyanarayan Katha', 'Vivah Sanskar', 'Rudra Abhishek'],
        bio: 'Pandit Sharma hails from a lineage of Vedic scholars in Varanasi. With over 25 years of experience, he specializes in Griha Pravesh and wedding ceremonies. He is known for his clear explanation of mantras and adhering to strict Vedic vidhi.',
        education: 'Acharya in Shukla Yajurveda from BHU',
        lineage: 'Kashi Vishwanath Parampara',
        languages_spoken: ['Hindi', 'Sanskrit', 'English'],
        testimonials: [
            { user: 'Rahul V.', text: 'Panditji conducted our Griha Pravesh with such devotion. He explained every step.' },
            { user: 'Sneha K.', text: 'Very professional and punctual. The ceremony was beautiful.' }
        ]
    }
};

const PriestProfile = () => {
    const { id } = useParams();
    const priest = PRIEST_DETAILS[1]; // Using mock data for ID 1 for all views currently

    if (!priest) return <div>Priest not found</div>;

    return (
        <div className="page-container profile-page">
            <div className="container">
                <div className="profile-grid">
                    {/* Main Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="main-content"
                    >
                        {/* Hero Section */}
                        <div className="sheet-layer profile-hero">
                            <div className="hero-grid">
                                <div className="profile-img-wrapper">
                                    <img src={priest.image} alt={priest.name} />
                                </div>
                                <div className="profile-header-info">
                                    <div className="badges">
                                        {priest.verified && <span className="badge verified"><ShieldCheck size={14} /> Verified</span>}
                                        {priest.bgChecked && <span className="badge bg-check"><CheckCircle size={14} /> Background Checked</span>}
                                    </div>
                                    <h1 className="text-sacred">{priest.name}</h1>
                                    <p className="location-text"><MapPin size={16} /> {priest.location} • {priest.experience} Experience</p>

                                    <div className="rating-block">
                                        <div className="stars">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={18} fill={i < Math.floor(priest.rating) ? "#FDB913" : "none"} color="#FDB913" />
                                            ))}
                                        </div>
                                        <span className="rating-val">{priest.rating}</span>
                                        <span className="review-count">({priest.reviews} Reviews)</span>
                                    </div>

                                    <div className="languages-list">
                                        <span className="label">Speaks:</span>
                                        {priest.languages.map(lang => <span key={lang} className="lang-tag">{lang}</span>)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* About Section */}
                        <div className="sheet-layer section-block">
                            <h2 className="section-title"><User size={20} /> About Panditji</h2>
                            <p className="bio-text">{priest.bio}</p>

                            <div className="credentials-box">
                                <h3>Credentials & Training</h3>
                                <div className="cred-grid">
                                    <div className="cred-item">
                                        <Award size={18} className="text-highlight" />
                                        <div>
                                            <span className="label">Education:</span>
                                            <span>{priest.education}</span>
                                        </div>
                                    </div>
                                    {priest.lineage && (
                                        <div className="cred-item">
                                            <Sparkles size={18} className="text-highlight" />
                                            <div>
                                                <span className="label">Lineage:</span>
                                                <span>{priest.lineage}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Rituals List */}
                        <div className="sheet-layer section-block">
                            <h2 className="section-title"><Om size={20} /> Expertise</h2>
                            <div className="expertise-grid">
                                {priest.rituals.map(ritual => (
                                    <div key={ritual} className="ritual-tag-item">
                                        <Kalash size={16} className="text-muted" />
                                        <span>{ritual}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reviews Preview */}
                        <div className="sheet-layer section-block">
                            <h2 className="section-title"><Star size={20} /> Devotee Experiences</h2>
                            <div className="reviews-list">
                                {priest.testimonials.map((review, idx) => (
                                    <div key={idx} className="review-item">
                                        <p className="review-text">"{review.text}"</p>
                                        <span className="review-author">- {review.user}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Sidebar */}
                    <aside className="profile-sidebar">
                        <div className="sheet-layer booking-card sticky-card">
                            <h3>Check Availability</h3>

                            {/* Mock Calendar Widget */}
                            <div className="mini-calendar">
                                <div className="cal-header">October 2026</div>
                                <div className="cal-grid">
                                    {/* Simplified cal grid */}
                                    {[...Array(7)].map((_, i) => <div key={i} className="cal-day-header">{['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}</div>)}
                                    {[...Array(30)].map((_, i) => (
                                        <div key={i} className={`cal-day ${i === 15 || i === 20 ? 'available' : ''}`}>
                                            {i + 1}
                                        </div>
                                    ))}
                                </div>
                                <div className="legend">
                                    <span className="dot available"></span> Available Dates
                                </div>
                            </div>

                            <Link to="/book-priest" className="btn btn-primary full-width mt-4">
                                Book with {priest.name.split(' ')[2] || 'Panditji'}
                            </Link>
                            <p className="text-center text-sm text-muted mt-2">
                                <ShieldCheck size={12} /> 100% Satisfaction Guarantee
                            </p>
                        </div>
                    </aside>
                </div>
            </div>

            <style>{`
                .profile-page {
                    padding: 100px 0 var(--spacing-xl);
                }

                .profile-grid {
                    display: grid;
                    grid-template-columns: 1fr 350px;
                    gap: var(--spacing-lg);
                    align-items: start;
                }

                .profile-hero {
                    margin-bottom: var(--spacing-md);
                    padding: var(--spacing-lg);
                }

                .hero-grid {
                    display: flex;
                    gap: var(--spacing-lg);
                }

                .profile-img-wrapper {
                    width: 180px;
                    height: 180px;
                    flex-shrink: 0;
                }

                .profile-img-wrapper img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-sm);
                }

                .badges {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 0.5rem;
                }

                .badge {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 0.8rem;
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-weight: 600;
                    text-transform: uppercase;
                }

                .badge.verified {
                    background: rgba(46, 125, 50, 0.1);
                    color: #2E7D32;
                    border: 1px solid rgba(46, 125, 50, 0.2);
                }
                
                .badge.bg-check {
                    background: rgba(25, 118, 210, 0.1);
                    color: #1976D2;
                    border: 1px solid rgba(25, 118, 210, 0.2);
                }

                .location-text {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    color: var(--color-text-muted);
                    margin-bottom: 0.75rem;
                }

                .rating-block {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 1rem;
                }
                
                .rating-val {
                    font-weight: bold;
                    color: var(--color-text-main);
                }

                .review-count {
                    color: var(--color-text-muted);
                    font-size: 0.9rem;
                }

                .languages-list {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .lang-tag {
                    background: var(--color-background);
                    border: 1px solid var(--color-border);
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-size: 0.9rem;
                    color: var(--color-text-main);
                }

                .section-block {
                    margin-bottom: var(--spacing-md);
                    padding: var(--spacing-lg);
                }

                .section-title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 1.25rem;
                    margin-bottom: 1rem;
                    border-bottom: 1px dashed var(--color-border);
                    padding-bottom: 0.5rem;
                }

                .bio-text {
                    line-height: 1.8;
                    color: var(--color-text-main);
                    margin-bottom: 1.5rem;
                }

                .credentials-box {
                    background: rgba(253, 185, 19, 0.05);
                    padding: 1rem;
                    border-radius: var(--radius-sm);
                    border: 1px solid rgba(253, 185, 19, 0.2);
                }
                
                .credentials-box h3 {
                    font-size: 1rem;
                    margin-bottom: 0.5rem;
                    color: var(--color-primary);
                }

                .cred-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.95rem;
                }

                .expertise-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 1rem;
                }

                .ritual-tag-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 0.75rem;
                    background: var(--color-background);
                    border-radius: var(--radius-sm);
                    border: 1px solid var(--color-border);
                }

                .review-item {
                    margin-bottom: 1rem;
                    padding-bottom: 1rem;
                    border-bottom: 1px dashed var(--color-border);
                }
                
                .review-item:last-child { margin-bottom: 0; border: none; }
                
                .review-text {
                    font-style: italic;
                    color: var(--color-text-main);
                    margin-bottom: 0.5rem;
                }
                
                .review-author {
                    font-weight: 600;
                    color: var(--color-primary);
                    font-size: 0.9rem;
                }

                /* Sidebar */
                .sticky-card {
                    position: sticky;
                    top: 100px;
                    padding: var(--spacing-lg);
                }

                .mini-calendar {
                    margin-top: 1rem;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-sm);
                    padding: 10px;
                    background: white;
                }
                
                .cal-header {
                    text-align: center;
                    font-weight: bold;
                    margin-bottom: 10px;
                    color: var(--color-primary);
                }
                
                .cal-grid {
                    display: grid;
                    grid-template-columns: repeat(7, 1fr);
                    gap: 4px;
                    text-align: center;
                    font-size: 0.85rem;
                }
                
                .cal-day-header {
                    color: var(--color-text-muted);
                    font-size: 0.75rem;
                    margin-bottom: 4px;
                }
                
                .cal-day {
                    aspect-ratio: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                }
                
                .cal-day.available {
                    background: var(--color-primary);
                    color: white;
                }
                
                .legend {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.8rem;
                    margin-top: 10px;
                    justify-content: center;
                }
                
                .dot.available {
                    width: 8px;
                    height: 8px;
                    background: var(--color-primary);
                    border-radius: 50%;
                }

                .mt-4 { margin-top: 1.5rem; }
                .mt-2 { margin-top: 0.75rem; }
                .text-sm { font-size: 0.85rem; }

                @media (max-width: 900px) {
                    .profile-grid {
                        grid-template-columns: 1fr;
                    }
                    .hero-grid {
                        flex-direction: column;
                        align-items: center;
                        text-align: center;
                    }
                    .profile-header-info {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                    }
                }
            `}</style>
        </div>
    );
};

export default PriestProfile;
