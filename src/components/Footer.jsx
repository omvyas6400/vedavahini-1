import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ShieldCheck, Globe } from 'lucide-react';
import TrustBadge from './ui/TrustBadge';
import { Om } from './SacredIcons';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="sheet-layer footer-sheet">
                <div className="container">
                    <div className="footer-grid">
                        {/* Column 1: Brand & Mission */}
                        <div className="footer-col brand-col">
                            <h3 className="footer-logo">
                                <Om size={28} />
                                <span className="logo-text">Vedavahini</span>
                            </h3>
                            <p className="footer-mission">
                                Connecting devotees with verified Vedic priests to perform rituals with sanctity, dignity, and devotion. Your spiritual journey begins here.
                            </p>
                            <div className="social-links">
                                <a href="#" aria-label="Visit our Facebook page"><Facebook size={18} /></a>
                                <a href="#" aria-label="Visit our Twitter page"><Twitter size={18} /></a>
                                <a href="#" aria-label="Visit our Instagram page"><Instagram size={18} /></a>
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul className="footer-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/priests">Book a Priest</Link></li>
                                <li><Link to="/services">Pooja Services</Link></li>
                                <li><Link to="/how-it-works">How It Works</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Support */}
                        <div className="footer-col">
                            <h4>Support</h4>
                            <ul className="footer-links">
                                <li><Link to="/faq">FAQ</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                                <li><Link to="/terms">Terms of Service</Link></li>
                                <li><Link to="/privacy">Privacy Policy</Link></li>
                                <li><Link to="/cancellation">Cancellation Policy</Link></li>
                            </ul>
                        </div>

                        {/* Column 4: Connect */}
                        <div className="footer-col contact-col">
                            <h4>Connect</h4>
                            <ul className="contact-list">
                                <li>
                                    <Phone size={16} className="contact-icon" />
                                    <span>+91 98765 43210</span>
                                </li>
                                <li>
                                    <Mail size={16} className="contact-icon" />
                                    <span>support@vedavahini.com</span>
                                </li>
                                <li>
                                    <MapPin size={16} className="contact-icon" />
                                    <span>Mumbai, India</span>
                                </li>
                                <li className="whatsapp-link">
                                    <a href="#">Chat on WhatsApp</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="footer-bottom">
                        <div className="copyright">
                            &copy; 2026 Vedavahini. Honoring traditions with trust.
                        </div>

                        <div className="footer-actions">
                            <div className="language-selector-footer">
                                <Globe size={14} />
                                <select defaultValue="en">
                                    <option value="en">English</option>
                                    <option value="hi">Hindi</option>
                                    <option value="sa">Sanskrit</option>
                                </select>
                            </div>
                            <div className="legal-badges">
                                <ShieldCheck size={14} /> 100% Secure
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .footer {
                    background-color: var(--color-background); /* Parchment */
                    border-top: 4px solid var(--color-border); /* Subtle top border */
                    color: #5D4037; /* Muted Brown Text */
                    padding: 0;
                    font-size: 0.95rem;
                }

                .footer-sheet {
                    padding: var(--spacing-xl) 0 var(--spacing-md);
                    background: transparent;
                    box-shadow: none; /* Remove sheet shadow for smoother blend if needed, or keep for depth */
                }

                .footer-grid {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
                    gap: var(--spacing-xl);
                    margin-bottom: var(--spacing-xl);
                }

                .footer-logo {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    color: var(--color-primary);
                    margin-bottom: 1rem;
                }

                .logo-text {
                    font-family: var(--font-family-serif);
                    font-size: 1.5rem;
                    font-weight: 700;
                }

                .footer-mission {
                    line-height: 1.6;
                    opacity: 0.9;
                    margin-bottom: 1.5rem;
                    max-width: 320px;
                }

                .social-links {
                    display: flex;
                    gap: 1rem;
                }

                .social-links a {
                    color: var(--color-primary);
                    opacity: 0.8;
                    transition: opacity 0.2s;
                }

                .social-links a:hover {
                    opacity: 1;
                }

                .footer h4 {
                    color: var(--color-text-main);
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 1.25rem;
                    font-family: var(--font-family-serif);
                }

                .footer-links {
                    list-style: none;
                }

                .footer-links li {
                    margin-bottom: 0.75rem;
                }

                .footer-links a {
                    color: var(--color-primary); /* Saffron Links */
                    text-decoration: none;
                    transition: color 0.2s;
                    font-weight: 500;
                }

                .footer-links a:hover {
                    color: #D35400; /* Darker Saffron on hover */
                    text-decoration: underline;
                }

                .contact-list {
                    list-style: none;
                }

                .contact-list li {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 1rem;
                }

                .contact-icon {
                    color: var(--color-primary);
                    flex-shrink: 0;
                }

                .whatsapp-link a {
                    color: #25D366;
                    font-weight: 600;
                    text-decoration: none;
                }

                .footer-bottom {
                    border-top: 1px solid rgba(93, 64, 55, 0.1);
                    padding-top: 1.5rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 1rem;
                }

                .footer-actions {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                }

                .language-selector-footer {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    opacity: 0.8;
                }

                .language-selector-footer select {
                    background: transparent;
                    border: none;
                    color: inherit;
                    font-size: 0.9rem;
                    cursor: pointer;
                    outline: none;
                }

                .legal-badges {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.85rem;
                    opacity: 0.8;
                }

                @media (max-width: 900px) {
                    .footer-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                    .brand-col {
                        grid-column: 1 / -1;
                        max-width: 100%;
                    }
                }

                @media (max-width: 600px) {
                    .footer-grid {
                        grid-template-columns: 1fr;
                    }
                    .footer-bottom {
                        flex-direction: column;
                        text-align: center;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
