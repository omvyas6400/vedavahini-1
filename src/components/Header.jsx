import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { Om } from './SacredIcons';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Pooja Services", path: "/services" },
        { name: "How It Works", path: "/how-it-works" },
        { name: "Book a Priest", path: "/book-priest" },
        { name: "Contact", path: "/contact" }
    ];

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <Link to="/" className="brand-logo">
                    <div className="logo-icon">
                        {/* Simple Om Icon Placeholder if not waiting for SacredIcons import in this file particularly */}
                        <Om size={24} />
                    </div>
                    <span className="brand-text">Vedavahini</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/priests" className={`nav-link ${location.pathname === '/priests' ? 'active' : ''}`}>
                        Find a Priest
                    </Link>

                    {/* Language Toggle */}
                    <button className="btn btn-ghost small-btn" aria-label="Change Language">
                        <Globe size={18} /> EN
                    </button>

                    <button className="btn btn-outline small-btn" style={{ border: '1px solid var(--color-primary)', marginRight: '0.5rem' }}>
                        Login
                    </button>
                    <Link to="/book-priest" className="btn btn-primary small-btn">
                        Book Now
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-menu-toggle"
                    aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
                    aria-expanded={isMobileMenuOpen}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Nav Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            className="mobile-nav"
                            initial={{ opacity: 0, x: '100%' }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                        >
                            <div className="mobile-nav-content">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className="mobile-nav-link"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <Link to="/book-priest" className="btn btn-primary full-width">
                                    Book Now
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style>{`
                .header {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    z-index: 1000;
                    padding: 1.5rem 0;
                    transition: all 0.3s ease;
                }

                .header.scrolled {
                    background: rgba(251, 247, 240, 0.95); /* Matches parchment base */
                    padding: 1rem 0;
                    box-shadow: var(--shadow-sm);
                    backdrop-filter: blur(8px);
                    border-bottom: 1px solid rgba(232, 213, 196, 0.6);
                }

                .header-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .brand-logo {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    text-decoration: none;
                    color: var(--color-text-main);
                }

                .logo-icon {
                    color: var(--color-primary);
                }

                .brand-text {
                    font-family: var(--font-family-serif);
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--color-accent);
                }

                .desktop-nav {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                }

                .nav-link {
                    text-decoration: none;
                    color: var(--color-text-main);
                    font-weight: 500;
                    font-size: 1rem;
                    transition: color 0.2s;
                    position: relative;
                }

                .nav-link:hover,
                .nav-link.active {
                    color: var(--color-primary);
                }

                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background: var(--color-primary);
                    border-radius: 2px;
                }

                .small-btn {
                    padding: 0.6rem 1.25rem;
                    font-size: 0.95rem;
                    text-decoration: none;
                }

                .mobile-menu-toggle {
                    display: none;
                    background: none;
                    color: var(--color-text-main);
                }

                .mobile-nav {
                    position: fixed;
                    top: 80px; /* Below header roughly */
                    left: 0;
                    width: 100%;
                    height: calc(100vh - 80px);
                    background: var(--color-background);
                    padding: 2rem;
                    border-top: 1px solid var(--color-border);
                }

                .mobile-nav-content {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .mobile-nav-link {
                    font-size: 1.25rem;
                    font-family: var(--font-family-serif);
                    color: var(--color-text-main);
                    text-decoration: none;
                    padding-bottom: 0.5rem;
                    border-bottom: 1px dashed var(--color-border);
                }

                .full-width {
                    width: 100%;
                    text-align: center;
                    display: block;
                }

                @media (max-width: 768px) {
                    .desktop-nav { display: none; }
                    .mobile-menu-toggle { display: block; }
                    .header { padding: 1rem 0; }
                }
                    .header { padding: 1rem 0; }
                }

                .btn-ghost {
                    background: transparent;
                    color: var(--color-text-main);
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                
                .btn-ghost:hover {
                    background: rgba(0,0,0,0.05);
                    border-radius: var(--radius-sm);
                }
            `}</style>
        </header>
    );
};

export default Header;
