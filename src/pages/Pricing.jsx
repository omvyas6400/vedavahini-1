import React from 'react';
import { motion } from 'framer-motion';
import { Kalash, Om, Diya } from '../components/SacredIcons';
import { CheckCircle, HelpCircle, Package, ShoppingBag, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const PRICING_DATA = [
    {
        name: 'Satyanarayan Katha',
        duration: '2 - 3 Hrs',
        range: '₹2,100 - ₹5,100',
        includes: ['Priest Dakshina', 'Travel', 'Basic Setup']
    },
    {
        name: 'Griha Pravesh',
        duration: '3 - 4 Hrs',
        range: '₹5,100 - ₹11,000',
        includes: ['Main Priest + Assistant', 'Vastu Puja', 'Travel']
    },
    {
        name: 'Ganapati Homa',
        duration: '1 - 2 Hrs',
        range: '₹3,100 - ₹7,100',
        includes: ['Priest Dakshina', 'Havan Setup', 'Travel']
    },
    {
        name: 'Vivah Sanskar',
        duration: '4 - 6 Hrs',
        range: '₹21,000 - ₹51,000',
        includes: ['Senior Acharya', 'Detailed Vidhi', 'Travel']
    }
];

const Pricing = () => {
    return (
        <div className="page-container pricing-page">
            <div className="container">
                <header className="page-header text-center mb-16">
                    <h1 className="text-sacred">Honest Pricing for Sacred Services</h1>
                    <p className="subtitle">Transparency is our tradition. No hidden costs, ever.</p>
                </header>

                {/* Pricing Table/Grid */}
                <div className="sheet-layer mb-20 p-8">
                    <h2 className="text-center text-xl font-serif mb-8 text-primary">Estimated Priest Dakshina</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {PRICING_DATA.map((item, idx) => (
                            <div key={idx} className="price-card text-center p-6 border border-dashed border-gray-300 rounded-lg">
                                <div className="icon-mb mb-4 text-primary flex justify-center">
                                    <Om size={24} />
                                </div>
                                <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                                <p className="text-sm text-muted mb-4">{item.duration}</p>
                                <div className="price-range text-xl font-bold text-sacred mb-4">
                                    {item.range}
                                </div>
                                <ul className="text-left text-sm text-muted space-y-2 mb-0">
                                    {item.includes.map(inc => (
                                        <li key={inc} className="flex items-center gap-2">
                                            <CheckCircle size={14} className="text-green-600" /> {inc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 bg-orange-50 p-4 rounded text-sm text-muted flex gap-3 text-left">
                        <Info size={20} className="text-primary flex-shrink-0" />
                        <p>
                            <strong>Note:</strong> Prices vary based on the Priest's experience, location availability, and complexity of the ritual. The final quote will be confirmed before you pay. Valid digital receipts are provided for every booking.
                        </p>
                    </div>
                </div>

                {/* Samagri Section */}
                <div className="mb-20">
                    <h2 className="text-center text-sacred text-2xl mb-10">Pooja Samagri Options</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Option 1: DIY */}
                        <div className="samagri-card sheet-layer p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <ShoppingBag size={100} />
                            </div>
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <ShoppingBag size={24} /> Bring Your Own
                            </h3>
                            <p className="text-muted mb-6">
                                We will provide you with a detailed, verified list of items specifically for your chosen ritual. You can purchase them from your local market.
                            </p>
                            <ul className="text-sm text-muted space-y-2 mb-8">
                                <li className="flex items-center gap-2"><CheckCircle size={16} /> Curated Checklist PDF</li>
                                <li className="flex items-center gap-2"><CheckCircle size={16} /> Brand Recommendations</li>
                                <li className="flex items-center gap-2"><CheckCircle size={16} /> No Extra Cost</li>
                            </ul>
                            <div className="mt-auto">
                                <span className="text-lg font-bold">No Charge</span>
                            </div>
                        </div>

                        {/* Option 2: Package */}
                        <div className="samagri-card sheet-layer p-8 relative overflow-hidden border-2 border-primary/20">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Package size={100} />
                            </div>
                            <div className="absolute top-4 right-4 bg-primary text-white text-xs px-2 py-1 rounded">Recommended</div>
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                                <Package size={24} /> All-Inclusive Package
                            </h3>
                            <p className="text-muted mb-6">
                                The priest brings everything needed. We source high-quality, pure ingredients (ghee, camphor, flowers) so you don't have to worry.
                            </p>
                            <ul className="text-sm text-muted space-y-2 mb-8">
                                <li className="flex items-center gap-2"><CheckCircle size={16} /> Pure Desi Ghee & Fresh Flowers</li>
                                <li className="flex items-center gap-2"><CheckCircle size={16} /> Eco-friendly Materials</li>
                                <li className="flex items-center gap-2"><CheckCircle size={16} /> Zero Hassle for You</li>
                            </ul>
                            <div className="mt-auto">
                                <span className="text-lg font-bold text-primary">From ₹500 - ₹2,500</span>
                                <span className="text-xs block text-muted">(Depends on ritual)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* No Hidden Costs Visual */}
                <div className="sheet-layer p-10 text-center max-w-3xl mx-auto">
                    <h2 className="text-2xl font-serif mb-8 text-sacred">Our "No Hidden Costs" Promise</h2>
                    <div className="cost-breakdown flex flex-col md:flex-row justify-center items-center gap-4 text-left">

                        <div className="breakdown-box flex-1 border rounded p-4 bg-white shadow-sm w-full">
                            <span className="block text-xs text-muted uppercase tracking-wider mb-1">You Pay</span>
                            <div className="text-xl font-bold text-gray-800">Booking Amount</div>
                            <p className="text-sm text-muted mt-2">
                                Includes Priest Dakshina + Travel + Booking Fee.
                            </p>
                        </div>

                        <div className="plus-sign text-2xl text-muted font-bold">+</div>

                        <div className="breakdown-box flex-1 border rounded p-4 bg-white shadow-sm w-full">
                            <span className="block text-xs text-muted uppercase tracking-wider mb-1">Optional</span>
                            <div className="text-xl font-bold text-primary">Samagri Package</div>
                            <p className="text-sm text-muted mt-2">
                                Only if you choose to have us arrange the materials.
                            </p>
                        </div>

                        <div className="equal-sign text-2xl text-muted font-bold">=</div>

                        <div className="breakdown-box flex-1 border-2 border-green-100 bg-green-50 rounded p-4 w-full">
                            <span className="block text-xs text-green-700 uppercase tracking-wider mb-1">Total</span>
                            <div className="text-xl font-bold text-green-800">Final Price</div>
                            <p className="text-sm text-green-700 mt-2">
                                No surprise demands. Tips are purely voluntary.
                            </p>
                        </div>

                    </div>
                </div>

                <div className="text-center mt-12">
                    <Link to="/book-priest" className="btn btn-primary">Check Prices for Your Date</Link>
                </div>

            </div>
            <style>{`
                .pricing-page {
                    padding: 120px 0 var(--spacing-xl);
                }
                .text-sacred {
                    color: var(--color-primary);
                }
            `}</style>
        </div>
    );
};

export default Pricing;
