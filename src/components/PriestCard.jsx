import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Award } from 'lucide-react';

const PriestCard = ({ priest }) => {
    return (
        <div className="priest-card">
            <div className="card-image-wrapper">
                <img src={priest.image} alt={priest.name} className="card-image" />
                <div className="badge-overlay">
                    {priest.verified && (
                        <span className="badge verified">
                            Verified
                        </span>
                    )}
                </div>
            </div>

            <div className="card-content">
                <div className="header-info">
                    <h3 className="priest-name">{priest.name}</h3>
                    <div className="location">
                        <MapPin size={14} /> {priest.location}
                    </div>
                </div>

                <div className="stats-row">
                    <div className="experience-badge">
                        <Award size={14} />
                        <span>{priest.experience} Exp</span>
                    </div>
                    <div className="rating-pill">
                        <Star size={14} fill="currentColor" />
                        <span>{priest.rating}</span>
                        <span className="count">({priest.reviewCount})</span>
                    </div>
                </div>

                <div className="specialties">
                    {priest.specialties.slice(0, 3).map((spec, index) => (
                        <span key={index} className="spec-tag">{spec}</span>
                    ))}
                    {priest.specialties.length > 3 && (
                        <span className="spec-tag more">+{priest.specialties.length - 3}</span>
                    )}
                </div>

                <div className="languages">
                    <span className="lang-label">Speaks:</span> {priest.languages.join(', ')}
                </div>

                <Link to={`/priest/${priest.id}`} className="btn btn-primary full-width-btn">
                    View Profile
                </Link>
            </div>

            <style>{`
                .priest-card {
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    transition: all 0.3s ease;
                }

                .priest-card:hover {
                    box-shadow: var(--shadow-md);
                    transform: translateY(-4px);
                    border-color: var(--color-primary-light);
                }

                .card-image-wrapper {
                    height: 240px; /* Consistent height for portrait look */
                    width: 100%;
                    position: relative;
                    overflow: hidden;
                }

                .card-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.5s ease;
                }
                
                .priest-card:hover .card-image {
                    transform: scale(1.05);
                }

                .badge-overlay {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                }

                .badge.verified {
                    background: rgba(46, 125, 50, 0.95);
                    color: white;
                    padding: 4px 10px;
                    border-radius: 4px; /* Slightly distinct from pill standard */
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }

                .card-content {
                    padding: 1.25rem;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                }

                .header-info {
                    margin-bottom: 0.75rem;
                }

                .priest-name {
                    font-size: 1.25rem;
                    font-family: var(--font-family-serif);
                    color: var(--color-text-main);
                    margin-bottom: 4px;
                    line-height: 1.3;
                }

                .location {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                }

                .stats-row {
                    display: flex;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                }

                .experience-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 4px 10px;
                    background: rgba(212, 128, 29, 0.1);
                    color: var(--color-primary);
                    border-radius: 4px;
                    font-size: 0.8rem;
                    font-weight: 600;
                }

                .rating-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    padding: 4px 8px;
                    background: #FFFDF5;
                    border: 1px solid #FDB913;
                    border-radius: 4px;
                    font-size: 0.8rem;
                    color: #B45309;
                    font-weight: 600;
                }

                .rating-pill .count {
                    color: #9CA3AF;
                    font-weight: 400;
                }

                .rating-pill svg {
                    color: #FDB913;
                }

                .specialties {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-bottom: 1.25rem;
                }

                .spec-tag {
                    font-size: 0.75rem;
                    padding: 4px 8px;
                    background: var(--color-background);
                    border-radius: 99px;
                    color: var(--color-text-main);
                }
                
                .spec-tag.more {
                    background: transparent;
                    border: 1px dashed var(--color-border);
                    color: var(--color-text-muted);
                }

                .languages {
                    font-size: 0.85rem;
                    color: var(--color-text-muted);
                    margin-bottom: 1.25rem;
                    padding-top: 0.75rem;
                    border-top: 1px dashed var(--color-border);
                }
                
                .languages .lang-label {
                    font-weight: 600;
                    color: var(--color-text-main);
                }

                .full-width-btn {
                    width: 100%;
                    text-align: center;
                    margin-top: auto;
                    text-decoration: none;
                }
            `}</style>
        </div>
    );
};

export default PriestCard;
