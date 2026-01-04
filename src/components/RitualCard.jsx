import React from 'react';
import { Clock, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const RitualCard = ({
    title,
    purpose,
    duration,
    icon,
    type = "display", // "display" | "select" | "action"
    selected = false,
    onSelect,
    ctaLink,
    ctaText = "Book Now"
}) => {

    // Display Mode (Pooja Services Catalog)
    if (type === "display" || type === "action") {
        return (
            <div className="ritual-card-display">
                <div className="icon-wrapper">
                    {icon}
                </div>
                <div className="content">
                    <h3 className="title">{title}</h3>
                    {purpose && <p className="purpose">{purpose}</p>}
                    <div className="meta">
                        <span className="duration">
                            <Clock size={14} /> {duration}
                        </span>
                    </div>
                </div>
                {type === "action" && ctaLink && (
                    <div className="footer">
                        <Link to={ctaLink} className="btn-link">
                            {ctaText} <ArrowRight size={16} />
                        </Link>
                    </div>
                )}

                <style>{`
                    .ritual-card-display {
                        background: var(--color-surface);
                        border: 1px solid var(--color-border);
                        border-radius: var(--radius-md);
                        padding: 1.5rem;
                        display: flex;
                        flex-direction: column;
                        transition: all 0.3s;
                        height: 100%;
                    }
                    .ritual-card-display:hover {
                        box-shadow: var(--shadow-md);
                        transform: translateY(-4px);
                        border-color: var(--color-primary-light);
                    }
                    .icon-wrapper {
                        margin-bottom: 1rem;
                        color: var(--color-primary);
                        width: 50px;
                        height: 50px;
                        background: rgba(212, 128, 29, 0.05);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .title {
                        font-size: 1.25rem;
                        margin-bottom: 0.5rem;
                        color: var(--color-text-main);
                        font-family: var(--font-family-serif);
                    }
                    .purpose {
                        font-size: 0.95rem;
                        color: var(--color-text-muted);
                        line-height: 1.6;
                        margin-bottom: 1rem;
                        flex-grow: 1;
                    }
                    .meta {
                        display: flex;
                        gap: 1rem;
                        margin-bottom: 1rem;
                        padding-top: 0.5rem;
                    }
                    .duration {
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        font-size: 0.85rem;
                        color: var(--color-text-muted);
                        font-weight: 500;
                    }
                    .footer {
                        padding-top: 1rem;
                        border-top: 1px dashed var(--color-border);
                    }
                    .btn-link {
                        display: inline-flex;
                        align-items: center;
                        gap: 6px;
                        text-decoration: none;
                        color: var(--color-primary);
                        font-weight: 600;
                        font-size: 0.95rem;
                        transition: gap 0.2s;
                    }
                    .btn-link:hover {
                        gap: 10px;
                    }
                `}</style>
            </div>
        );
    }

    // Select Mode (Booking Wizard, Selectables)
    if (type === "select") {
        return (
            <div
                className={`ritual-card-select ${selected ? 'selected' : ''}`}
                onClick={onSelect}
            >
                <div className="icon-wrapper-sm">
                    {icon}
                </div>
                <div className="info">
                    <h3 className="title-sm">{title}</h3>
                    <span className="duration-sm"><Clock size={12} /> {duration}</span>
                </div>
                <div className="indicator">
                    {selected ? <Check size={20} /> : <ChevronRight size={20} />}
                </div>

                <style>{`
                    .ritual-card-select {
                        border: 1px solid var(--color-border);
                        border-radius: var(--radius-md);
                        padding: 1.25rem;
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        cursor: pointer;
                        transition: all 0.2s;
                        background: var(--color-surface);
                        position: relative;
                    }
                    .ritual-card-select:hover {
                        border-color: var(--color-primary);
                        background: rgba(212, 128, 29, 0.02);
                        transform: translateY(-2px);
                    }
                    .ritual-card-select.selected {
                        border-color: var(--color-primary);
                        background: rgba(212, 128, 29, 0.05);
                        box-shadow: 0 0 0 2px rgba(212, 128, 29, 0.1);
                    }
                    .icon-wrapper-sm {
                        color: var(--color-primary);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .info {
                        flex: 1;
                    }
                    .title-sm {
                        font-size: 1.1rem;
                        margin-bottom: 0.25rem;
                        color: var(--color-text-main);
                        font-family: var(--font-family-serif);
                    }
                    .duration-sm {
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        font-size: 0.85rem;
                        color: var(--color-text-muted);
                    }
                    .indicator {
                        color: var(--color-primary);
                        opacity: 0.5;
                        transition: opacity 0.2s;
                    }
                    .ritual-card-select:hover .indicator,
                    .ritual-card-select.selected .indicator {
                        opacity: 1;
                    }
                `}</style>
            </div>
        );
    }
};

export default RitualCard;
