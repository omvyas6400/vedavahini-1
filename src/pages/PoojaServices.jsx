import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Kalash, Om, Namaskar, Diya, Lotus } from '../components/SacredIcons';
import RitualCard from '../components/RitualCard';

const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'life-events', label: 'Life Milestones' },
    { id: 'home', label: 'Home Rituals' },
    { id: 'festivals', label: 'Festivals' },
    { id: 'remedial', label: 'Remedial' },
];

const services = [
    {
        id: 1,
        name: 'Griha Pravesh',
        category: 'life-events',
        icon: <Kalash size={32} />,
        duration: '3 - 4 Hrs',
        desc: 'A sacred ceremony performed before entering a new home to invite positive energy and divine blessings.'
    },
    {
        id: 2,
        name: 'Satyanarayan Katha',
        category: 'home',
        icon: <Om size={32} />,
        duration: '2 - 3 Hrs',
        desc: 'A ritual performed to seek blessings from Lord Vishnu for health, wealth, and prosperity.'
    },
    {
        id: 3,
        name: 'Ganesh Pooja',
        category: 'festivals',
        icon: <Diya size={32} />,
        duration: '1 Hr',
        desc: 'Invoking Lord Ganesha to remove obstacles and ensure success in new beginnings.'
    },
    {
        id: 4,
        name: 'Navagraha Shanti',
        category: 'remedial',
        icon: <Lotus size={32} />,
        duration: '2 - 3 Hrs',
        desc: 'Pacifying the nine planets to reduce malefic effects and bring harmony to life.'
    },
    {
        id: 5,
        name: 'Namkaran Sanskar',
        category: 'life-events',
        icon: <Namaskar size={32} />,
        duration: '1 - 2 Hrs',
        desc: 'traditional naming ceremony for a newborn, performed to bless the child with a bright future.'
    },
    {
        id: 6,
        name: 'Maha Mrityunjaya Jaap',
        category: 'remedial',
        icon: <Om size={32} />,
        duration: '3 - 5 Hrs',
        desc: 'Powerful mantra chanting for health, longevity, and protection from untimely calamities.'
    },
    {
        id: 7,
        name: 'Lakshmi Pooja',
        category: 'festivals',
        icon: <Kalash size={32} />,
        duration: '1.5 Hrs',
        desc: 'Worship of Goddess Lakshmi to invite wealth, prosperity, and abundance into the home.'
    },
    {
        id: 8,
        name: 'Vastu Shanti',
        category: 'home',
        icon: <Lotus size={32} />,
        duration: '3 - 4 Hrs',
        desc: 'Correcting Vastu doshas and harmonizing the five elements in your living space.'
    }
];

const PoojaServices = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredServices = services.filter(service => {
        const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
        const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="page-container services-page">
            <div className="container">
                <header className="page-header text-center mb-12">
                    <h1 className="text-sacred">Divine Services</h1>
                    <p className="subtitle">Explore our comprehensive list of Vedic rituals.</p>
                </header>

                <div className="sheet-layer">
                    {/* Controls Row */}
                    <div className="controls-row">
                        {/* Categories Tabs */}
                        <div className="category-tabs">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    className={`cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat.id)}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>

                        {/* Search Bar */}
                        <div className="search-bar">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search rituals..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Services Grid */}
                    <div className="services-grid">
                        <motion.div layout className="grid-inner">
                            {filteredServices.length > 0 ? (
                                filteredServices.map((service) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        key={service.id}
                                    >
                                        <RitualCard
                                            type="action"
                                            title={service.name}
                                            purpose={service.desc}
                                            duration={service.duration}
                                            icon={service.icon}
                                            ctaLink="/book-priest"
                                            ctaText="Book Now"
                                        />
                                    </motion.div>
                                ))
                            ) : (
                                <div className="no-results">
                                    <p>No rituals found matching your criteria.</p>
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>

            <style>{`
                .services-page {
                    padding: 100px 0 var(--spacing-xl);
                }

                .controls-row {
                    display: flex;
                    flex-wrap: wrap;
                    gap: var(--spacing-md);
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: var(--spacing-lg);
                    border-bottom: 1px dashed var(--color-border);
                    padding-bottom: var(--spacing-md);
                }

                .category-tabs {
                    display: flex;
                    gap: 0.5rem;
                    flex-wrap: wrap;
                }

                .cat-tab {
                    padding: 0.5rem 1rem;
                    border-radius: 999px;
                    border: 1px solid transparent;
                    background: transparent;
                    color: var(--color-text-muted);
                    font-size: 0.95rem;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .cat-tab:hover {
                    background: rgba(212, 128, 29, 0.05);
                    color: var(--color-primary);
                }

                .cat-tab.active {
                    background: var(--color-primary);
                    color: white;
                    border-color: var(--color-primary);
                }

                .search-bar {
                    position: relative;
                    min-width: 250px;
                }

                .search-icon {
                    position: absolute;
                    left: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: var(--color-text-muted);
                }

                .search-bar input {
                    width: 100%;
                    padding: 10px 10px 10px 40px;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    font-family: inherit;
                    font-size: 0.95rem;
                    outline: none;
                    background: var(--color-surface);
                }

                .search-bar input:focus {
                    border-color: var(--color-primary);
                    box-shadow: 0 0 0 2px rgba(212, 128, 29, 0.1);
                }

                .grid-inner {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: var(--spacing-md);
                }


                .btn-link:hover {
                    gap: 10px;
                }
                
                .no-results {
                    text-align: center;
                    grid-column: 1 / -1;
                    padding: 3rem;
                    color: var(--color-text-muted);
                }

                @media (max-width: 768px) {
                    .controls-row {
                        flex-direction: column;
                        align-items: stretch;
                        gap: 1rem;
                    }
                    .search-bar { width: 100%; }
                }
            `}</style>
        </div>
    );
};

export default PoojaServices;
