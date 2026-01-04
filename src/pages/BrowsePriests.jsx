import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import PriestCard from '../components/PriestCard';

// Mock Data
const MOCK_PRIESTS = [
    {
        id: 1,
        name: 'Pandit A. Sharma',
        image: 'https://images.unsplash.com/photo-1545620803-a20d22223bb0?q=80&w=600&auto=format&fit=crop',
        rating: 4.9,
        reviewCount: 124,
        experience: '25 Yrs',
        location: 'Varanasi',
        languages: ['Hindi', 'Sanskrit', 'English'],
        specialties: ['Griha Pravesh', 'Vedic Astrology', 'Vivah Sanskar'],
        verified: true
    },
    {
        id: 2,
        name: 'Pandit V. Rao',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
        rating: 4.8,
        reviewCount: 89,
        experience: '18 Yrs',
        location: 'Hyderabad',
        languages: ['Telugu', 'Sanskrit', 'Hindi'],
        specialties: ['Satyanarayan Katha', 'Ganapati Homa', 'Namkaran'],
        verified: true
    },
    {
        id: 3,
        name: 'Pandit S. Mishra',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
        rating: 4.7,
        reviewCount: 56,
        experience: '12 Yrs',
        location: 'Mumbai',
        languages: ['Hindi', 'Marathi', 'Sanskrit'],
        specialties: ['Laxmi Pooja', 'Vastu Shanti', 'Navagraha'],
        verified: true
    },
    {
        id: 4,
        name: 'Pandit K. Iyer',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
        rating: 5.0,
        reviewCount: 42,
        experience: '30 Yrs',
        location: 'Chennai',
        languages: ['Tamil', 'Sanskrit', 'English'],
        specialties: ['Rudrabhishek', 'Ayush Homa', 'Vivah Sanskar'],
        verified: true
    },
    {
        id: 5,
        name: 'Pandit R. Desai',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
        rating: 4.6,
        reviewCount: 38,
        experience: '15 Yrs',
        location: 'Ahmedabad',
        languages: ['Gujarati', 'Hindi', 'Sanskrit'],
        specialties: ['Ganesh Pooja', 'Laghu Rudra', 'Katha'],
        verified: false
    }
];

const FILTER_OPTIONS = {
    languages: ['Hindi', 'Sanskrit', 'English', 'Telugu', 'Tamil', 'Marathi', 'Gujarati'],
    specialties: ['Griha Pravesh', 'Vivah Sanskar', 'Satyanarayan Katha', 'Vastu Shanti', 'Astrology'],
    locations: ['Varanasi', 'Mumbai', 'Hyderabad', 'Chennai', 'Ahmedabad']
};

const BrowsePriests = () => {
    const [filters, setFilters] = useState({
        languages: [],
        specialties: [],
        location: ''
    });
    const [searchQuery, setSearchQuery] = useState('');

    const toggleFilter = (type, value) => {
        setFilters(prev => {
            const current = prev[type];
            if (current.includes(value)) {
                return { ...prev, [type]: current.filter(item => item !== value) };
            } else {
                return { ...prev, [type]: [...current, value] };
            }
        });
    };

    const activePriests = MOCK_PRIESTS.filter(priest => {
        const matchesSearch = priest.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLang = filters.languages.length === 0 || priest.languages.some(l => filters.languages.includes(l));
        const matchesSpec = filters.specialties.length === 0 || priest.specialties.some(s => filters.specialties.includes(s));
        const matchesLoc = filters.location === '' || priest.location === filters.location;

        return matchesSearch && matchesLang && matchesSpec && matchesLoc;
    });

    return (
        <div className="page-container browse-priests-page">
            <div className="container">
                <header className="page-header text-center mb-12">
                    <h1 className="text-sacred">Find a Vedic Priest</h1>
                    <p className="subtitle">Connect with verified pandits for your sacred rituals.</p>
                </header>

                <div className="layout-grid">
                    {/* Filters Sidebar */}
                    <aside className="filters-sidebar sheet-layer">
                        <div className="filter-header">
                            <h3><Filter size={18} /> Filters</h3>
                            {(filters.languages.length > 0 || filters.specialties.length > 0 || filters.location) && (
                                <button
                                    className="clear-btn"
                                    onClick={() => setFilters({ languages: [], specialties: [], location: '' })}
                                >
                                    Clear All
                                </button>
                            )}
                        </div>

                        {/* Language Filter */}
                        <div className="filter-group">
                            <h4>Language</h4>
                            <div className="checkbox-list">
                                {FILTER_OPTIONS.languages.map(lang => (
                                    <label key={lang} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={filters.languages.includes(lang)}
                                            onChange={() => toggleFilter('languages', lang)}
                                        />
                                        <span>{lang}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Specialty Filter */}
                        <div className="filter-group">
                            <h4>Specialty</h4>
                            <div className="checkbox-list">
                                {FILTER_OPTIONS.specialties.map(spec => (
                                    <label key={spec} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={filters.specialties.includes(spec)}
                                            onChange={() => toggleFilter('specialties', spec)}
                                        />
                                        <span>{spec}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Location Filter */}
                        <div className="filter-group">
                            <h4>Location</h4>
                            <select
                                value={filters.location}
                                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                                className="location-select"
                            >
                                <option value="">All Locations</option>
                                {FILTER_OPTIONS.locations.map(loc => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="priests-content">
                        {/* Search Bar */}
                        <div className="search-bar-wrapper sheet-layer">
                            <Search className="search-icon" size={20} />
                            <input
                                type="text"
                                placeholder="Search by priest name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Results Grid */}
                        <div className="priests-grid">
                            {activePriests.length > 0 ? (
                                activePriests.map(priest => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        key={priest.id}
                                    >
                                        <PriestCard priest={priest} />
                                    </motion.div>
                                ))
                            ) : (
                                <div className="no-results sheet-layer">
                                    <p>No priests found matching your criteria.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .browse-priests-page {
                    padding: 100px 0 var(--spacing-xl);
                }

                .layout-grid {
                    display: grid;
                    grid-template-columns: 280px 1fr;
                    gap: var(--spacing-lg);
                    align-items: start;
                }

                .filters-sidebar {
                    padding: var(--spacing-md);
                    position: sticky;
                    top: 100px;
                }

                .filter-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                    border-bottom: 1px solid var(--color-border);
                    padding-bottom: 0.5rem;
                }

                .clear-btn {
                    background: none;
                    border: none;
                    color: var(--color-primary);
                    font-size: 0.85rem;
                    cursor: pointer;
                    text-decoration: underline;
                }

                .filter-group {
                    margin-bottom: 1.5rem;
                }

                .filter-group h4 {
                    font-size: 1rem;
                    margin-bottom: 0.75rem;
                    color: var(--color-text-main);
                }

                .checkbox-list {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.95rem;
                    color: var(--color-text-muted);
                    cursor: pointer;
                }

                .location-select {
                    width: 100%;
                    padding: 8px;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-sm);
                    background: var(--color-background);
                }

                .search-bar-wrapper {
                    position: relative;
                    padding: 0; /* Override sheet padding for this specific element maybe? or keep it */
                    margin-bottom: var(--spacing-md);
                    display: flex;
                    align-items: center;
                    /* Reuse sheet styles but specific adjustments */
                }
                
                .search-bar-wrapper input {
                    width: 100%;
                    padding: 1rem 1rem 1rem 3rem;
                    border: none;
                    background: transparent;
                    font-size: 1rem;
                    outline: none;
                }
                
                .search-bar-wrapper .search-icon {
                    position: absolute;
                    left: 1rem;
                    color: var(--color-text-muted);
                }

                .priests-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: var(--spacing-md);
                }
                
                .no-results {
                    text-align: center;
                    padding: 3rem;
                    grid-column: 1 / -1;
                }

                @media (max-width: 900px) {
                    .layout-grid {
                        grid-template-columns: 1fr;
                    }
                    .filters-sidebar {
                        position: static;
                        margin-bottom: var(--spacing-md);
                    }
                }
            `}</style>
        </div>
    );
};

export default BrowsePriests;
