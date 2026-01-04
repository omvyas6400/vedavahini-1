import React from 'react';
import { motion } from 'framer-motion';
import { Om, Kalash, Namaskar, Diya, Lotus } from '../components/SacredIcons';
import { ShieldCheck, Heart, Users, Globe } from 'lucide-react';

const About = () => {
    return (
        <div className="page-container about-page">
            <div className="container">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-widest uppercase mb-2 block">Our Mission</span>
                    <h1 className="text-sacred mb-6">Bridging Tradition & Technology</h1>
                    <p className="max-w-2xl mx-auto text-lg text-muted">
                        Vedavahini was born from a simple yet profound desire: to make authentic Vedic rituals accessible to every Hindu household, regardless of where they reside on the globe.
                    </p>
                </div>

                {/* Values Grid */}
                <div className="sheet-layer mb-16">
                    <h2 className="text-center mb-8 font-serif text-2xl text-sacred">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="value-card text-center">
                            <div className="icon-wrapper mx-auto mb-4">
                                <Om size={32} />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Sanctity (Pavitrata)</h3>
                            <p className="text-sm text-muted">Upholding the strict Vedic vidhi and maintaining the spiritual purity of every ritual performed.</p>
                        </div>
                        <div className="value-card text-center">
                            <div className="icon-wrapper mx-auto mb-4">
                                <ShieldCheck size={32} color="#D4801D" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Trust (Vishwas)</h3>
                            <p className="text-sm text-muted">Every priest on our platform is verified for their lineage, education, and conduct.</p>
                        </div>
                        <div className="value-card text-center">
                            <div className="icon-wrapper mx-auto mb-4">
                                <Namaskar size={32} />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Service (Seva)</h3>
                            <p className="text-sm text-muted">Serving the community by preserving our ancient heritage and passing it to the next generation.</p>
                        </div>
                        <div className="value-card text-center">
                            <div className="icon-wrapper mx-auto mb-4">
                                <Globe size={32} color="#D4801D" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Accessibility</h3>
                            <p className="text-sm text-muted">Shouldering the logistical burden so you can focus entirely on your devotion and prayers.</p>
                        </div>
                    </div>
                </div>

                {/* Origin Story */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                    <div className="order-2 md:order-1">
                        <h2 className="text-sacred text-2xl mb-4">Our Spiritual Journey</h2>
                        <div className="prose text-muted">
                            <p className="mb-4">
                                The idea for Vedavahini came when our founder struggled to find a priest for his new home's Griha Pravesh in a new city. The disconnect between modern families and traditional pandits was evident.
                            </p>
                            <p className="mb-4">
                                <strong>"Why should finding a spiritual guide be difficult?"</strong> he asked.
                            </p>
                            <p>
                                Thus, Vedavahini was conceived—not just as a booking platform, but as a bridge. A bridge that connects the wisdom of Kashi and the rituals of the Vedas with the fast-paced life of modern devotees. Today, we are proud to support over 500+ Vedic families while bringing peace to thousands of homes.
                            </p>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="image-frame-decoration p-4 border border-primary/20 rounded-lg">
                            <img
                                src="https://images.unsplash.com/photo-1605362947937-567f1b74828f?q=80&w=800&auto=format&fit=crop"
                                alt="Vedic Ceremony"
                                className="w-full h-auto rounded shadow-md"
                            />
                        </div>
                    </div>
                </div>

                {/* Team/Community Stats */}
                <div className="sheet-layer text-center py-12">
                    <h2 className="text-sacred text-2xl mb-8">Growing Together</h2>
                    <div className="flex flex-wrap justify-center gap-12">
                        <div className="stat-item">
                            <div className="text-4xl font-bold text-primary mb-2">500+</div>
                            <div className="text-muted uppercase text-sm tracking-wider">Verified Priests</div>
                        </div>
                        <div className="stat-item">
                            <div className="text-4xl font-bold text-primary mb-2">5k+</div>
                            <div className="text-muted uppercase text-sm tracking-wider">Poojas Conducted</div>
                        </div>
                        <div className="stat-item">
                            <div className="text-4xl font-bold text-primary mb-2">12</div>
                            <div className="text-muted uppercase text-sm tracking-wider">Cities Active</div>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
                .about-page {
                    padding: 120px 0 var(--spacing-xl);
                }
                
                .icon-wrapper {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: rgba(212, 128, 29, 0.05); /* surface-warm */
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-primary);
                }

                .value-card {
                    padding: 1rem;
                }
             `}</style>
        </div>
    );
};

export default About;
