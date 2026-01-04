import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';

const ARTICLES = [
    {
        id: 1,
        category: "Ritual Science",
        title: "Why We Use Ghee in Havan?",
        excerpt: "Discover the Ayurvedic and spiritual benefits of offering pure cow ghee into the sacred fire.",
        readTime: "3 min read"
    },
    {
        id: 2,
        category: "Mantra Vidya",
        title: "The Power of Om Namah Shivaya",
        excerpt: "Understanding the vibration and meaning behind the Panchakshari Mantra.",
        readTime: "5 min read"
    },
    {
        id: 3,
        category: "Festival Guide",
        title: "Preparing for Satyanarayan Puja",
        excerpt: "A complete checklist of samagri and bhog to prepare for the Katha at home.",
        readTime: "4 min read"
    }
];

const EducationSection = () => {
    return (
        <section className="education-section">
            <div className="container">
                <div className="section-header text-center mb-10">
                    <h2 className="title-serif">Wisdom & <span className="text-highlight">Tradition</span></h2>
                    <p className="subtitle">Deepen your understanding of Sanatana Dharma through our curated knowledge hub.</p>
                </div>

                <div className="articles-grid">
                    {ARTICLES.map(article => (
                        <article key={article.id} className="article-card hover-lift">
                            <div className="card-top">
                                <span className="category-tag">{article.category}</span>
                                <span className="read-time">{article.readTime}</span>
                            </div>
                            <h3>{article.title}</h3>
                            <p>{article.excerpt}</p>
                            <a href="#" className="read-more">Read Article <ArrowRight size={14} /></a>
                        </article>
                    ))}
                </div>
            </div>

            <style>{`
                .education-section {
                    padding: 4rem 0;
                    background: linear-gradient(to bottom, #FFF9F0, #fff); 
                }

                .title-serif {
                    font-family: var(--font-family-serif);
                    font-size: 2rem;
                    color: var(--color-text-main);
                    margin-bottom: 0.5rem;
                }

                .subtitle {
                    color: var(--color-text-muted);
                }

                .articles-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem;
                }

                .article-card {
                    background: white;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    transition: all 0.3s;
                }

                .card-top {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                    font-size: 0.8rem;
                }

                .category-tag {
                    color: var(--color-primary);
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .read-time {
                    color: var(--color-text-muted);
                }

                .article-card h3 {
                    font-size: 1.25rem;
                    color: var(--color-text-main);
                    margin-bottom: 0.75rem;
                    line-height: 1.4;
                }

                .article-card p {
                    color: var(--color-text-muted);
                    font-size: 0.95rem;
                    line-height: 1.6;
                    margin-bottom: 1.5rem;
                    flex-grow: 1;
                }

                .read-more {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    color: var(--color-text-main);
                    font-weight: 600;
                    text-decoration: none;
                    font-size: 0.9rem;
                    border-top: 1px dashed var(--color-border);
                    padding-top: 1rem;
                }

                .read-more:hover {
                    color: var(--color-primary);
                }

                @media (max-width: 768px) {
                    .education-section {
                        padding: 3rem 0;
                    }
                }
            `}</style>
        </section>
    );
};

export default EducationSection;
