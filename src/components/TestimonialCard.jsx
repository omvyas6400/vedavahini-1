import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, ritual, date, rating, quote, image, className = "" }) => {
    return (
        <div className={`testimonial-card ${className}`}>
            <div className="card-header">
                <div className="rating">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={16}
                            fill={i < Math.floor(rating) ? "currentColor" : "none"}
                            className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}
                        />
                    ))}
                </div>
                <Quote size={24} className="quote-icon" />
            </div>

            <p className="quote-text">"{quote}"</p>

            <div className="card-footer">
                {image && <img src={image} alt={name} className="author-img" />}
                <div className="author-info">
                    <h4 className="author-name">{name}</h4>
                    <div className="author-meta">{ritual} • {date}</div>
                </div>
            </div>

            <style>{`
                .testimonial-card {
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    transition: all 0.3s;
                }
                .testimonial-card:hover {
                    box-shadow: var(--shadow-md);
                    transform: translateY(-2px);
                    border-color: var(--color-primary-light);
                }
                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: start;
                    margin-bottom: 1rem;
                }
                .rating {
                    display: flex;
                    gap: 2px;
                    color: #FDB913; /* Sacred Gold */
                }
                .quote-icon {
                    color: rgba(212, 128, 29, 0.2);
                }
                .quote-text {
                    font-size: 1rem;
                    color: var(--color-text-muted);
                    font-style: italic;
                    line-height: 1.6;
                    margin-bottom: 1.5rem;
                    flex-grow: 1;
                }
                .card-footer {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: auto;
                    padding-top: 1rem;
                    border-top: 1px dashed var(--color-border);
                }
                .author-img {
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    object-fit: cover;
                }
                .author-name {
                    font-weight: 600;
                    font-size: 0.95rem;
                    color: var(--color-text-main);
                    margin-bottom: 2px;
                }
                .author-meta {
                    font-size: 0.8rem;
                    color: var(--color-text-muted);
                }
            `}</style>
        </div>
    );
};

export default TestimonialCard;
