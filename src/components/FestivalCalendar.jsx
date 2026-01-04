import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const UPCOMING_FESTIVALS = [
    {
        id: 1,
        name: "Ganesh Chaturthi",
        date: "Sep 7, 2026",
        day: "Monday",
        ritual: "Ganapati Sthapana",
        daysLeft: 12
    },
    {
        id: 2,
        name: "Navratri Ghatsthapana",
        date: "Oct 3, 2026",
        day: "Saturday",
        ritual: "Durga Saptashati",
        daysLeft: 38
    },
    {
        id: 3,
        name: "Diwali Lakshmi Puja",
        date: "Nov 1, 2026",
        day: "Sunday",
        ritual: "Lakshmi Kubera Havan",
        daysLeft: 67
    }
];

const FestivalCalendar = () => {
    return (
        <section className="festival-section sheet-layer mt-8">
            <div className="header-row">
                <h2 className="section-title">
                    <Calendar size={20} /> Upcoming Auspicious Days
                </h2>
                <a href="#" className="view-all-link">View Full Calendar <ArrowRight size={14} /></a>
            </div>

            <div className="festival-grid">
                {UPCOMING_FESTIVALS.map(fest => (
                    <div key={fest.id} className="festival-card hover-lift">
                        <div className="fest-date-box">
                            <span className="month">{fest.date.split(' ')[0]}</span>
                            <span className="day">{fest.date.split(' ')[1].replace(',', '')}</span>
                        </div>
                        <div className="fest-content">
                            <h4 className="fest-name">{fest.name}</h4>
                            <p className="fest-ritual">Rec: {fest.ritual}</p>
                            <span className="countdown-badge">{fest.daysLeft} Days to go</span>
                        </div>
                        <button className="book-btn">Book</button>
                    </div>
                ))}
            </div>

            <style>{`
                .festival-section {
                    padding: 1.5rem;
                    margin-bottom: var(--spacing-lg);
                }

                .header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                    border-bottom: 1px dashed var(--color-border);
                    padding-bottom: 0.75rem;
                }

                .section-title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 1.25rem;
                    color: var(--color-text-main);
                    margin: 0;
                }

                .view-all-link {
                    font-size: 0.9rem;
                    color: var(--color-primary);
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }

                .festival-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 1rem;
                }

                .festival-card {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    background: var(--color-background);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    transition: all 0.2s;
                }

                .fest-date-box {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    background: rgba(212, 128, 29, 0.1);
                    color: var(--color-primary);
                    width: 50px;
                    height: 50px;
                    border-radius: var(--radius-sm);
                    font-weight: 700;
                    line-height: 1.2;
                }

                .month { font-size: 0.7rem; text-transform: uppercase; }
                .day { font-size: 1.1rem; }

                .fest-content {
                    flex: 1;
                }

                .fest-name {
                    font-size: 1rem;
                    color: var(--color-text-main);
                    margin-bottom: 2px;
                }

                .fest-ritual {
                    font-size: 0.8rem;
                    color: var(--color-text-muted);
                    margin-bottom: 6px;
                }

                .countdown-badge {
                    font-size: 0.7rem;
                    background: #E8F5E9;
                    color: #2E7D32;
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-weight: 600;
                }

                .book-btn {
                    padding: 6px 12px;
                    font-size: 0.85rem;
                    background: var(--color-surface);
                    border: 1px solid var(--color-primary);
                    color: var(--color-primary);
                    border-radius: 4px;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .book-btn:hover {
                    background: var(--color-primary);
                    color: white;
                }
            `}</style>
        </section>
    );
};

export default FestivalCalendar;
