import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, BookOpen, Users, Star, CreditCard, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ_CATEGORIES = [
    { id: 'booking', label: 'Booking & Scheduling', icon: <BookOpen size={20} /> },
    { id: 'priests', label: 'Our Priests', icon: <Users size={20} /> },
    { id: 'rituals', label: 'Rituals & Prep', icon: <Star size={20} /> },
    { id: 'payment', label: 'Payments & Policies', icon: <CreditCard size={20} /> },
    { id: 'spiritual', label: 'Spiritual Guidance', icon: <Sparkles size={20} /> }
];

const FAQ_DATA = {
    booking: [
        { q: "How far in advance should I book?", a: "We recommend booking at least 1 week in advance, especially for auspicious dates (Muhurat dates), which fill up quickly. However, we do accept bookings up to 48 hours prior subject to availability." },
        { q: "Can I book for someone else?", a: "Yes, absolutely. When booking, you can specify the 'Kartary' (the person performing the puja) details separately from your contact details." },
        { q: "What if I don't know the exact ritual I need?", a: "Don't worry. You can book a 'Consultation' first, or contact our support team. We will guide you based on your needs, occassion, and family traditions." },
        { q: "How do I know which priest to choose?", a: "Our profiles highlight verified experience, languages spoken, and specialties. You can browse reviews to see who resonates with you, or let us recommend the best match." }
    ],
    priests: [
        { q: "How are priests verified?", a: "Our verification is rigorous. We check: 1) Identification (Aadhaar), 2) Vedic Education Background (parampara), and 3) Conduct a mock ritual assessment by senior Acharyas." },
        { q: "Can I request a specific priest again?", a: "Yes! If you liked a priest, you can request them directly for future pujas. Their availability calendar is visible on their profile." },
        { q: "What if the priest can't make it?", a: "In the rare event of an emergency, Vedavahini guarantees a backup priest of equivalent experience and lineage, so your auspicious ceremony is never disrupted." },
        { q: "Do priests travel outside the city?", a: "Standard bookings are for within city limits. For outstation requests, please contact our support team for a custom travel package." }
    ],
    rituals: [
        { q: "How long does each ritual take?", a: "Durations vary. A simple Ganesh Puja is ~45 mins, while a Wedding can be 4-6 hours. Each service page lists the typical duration ranges." },
        { q: "What do I need to prepare at home?", a: "We provide a simplified 'Pre-Puja Checklist' upon booking (e.g., cleaning the area, keeping idols ready). If you select our Samagri package, we bring all materials." },
        { q: "Can rituals be customized?", a: "Yes. Vedic rituals follow a core structure (Vidhi), but we can accommodate your specific family customs or time constraints. Please discuss this with the priest beforehand." },
        { q: "What if I don't have all the items?", a: "If you chose 'Bring Your Own Samagri' but missed a few items, the priest usually carries a small backup kit, but it's best to confirm. Alternatively, choose our All-Inclusive package." }
    ],
    payment: [
        { q: "When do I pay?", a: "A small booking deposit (approx 20%) is required to confirm the slot. The remaining balance is paid after the ritual is successfully completed." },
        { q: "What's the cancellation policy?", a: "Free cancellation up to 48 hours before the scheduled time. Cancellations within 24-48 hours incur a 10% fee. Less than 24 hours is non-refundable." },
        { q: "Are there any hidden fees?", a: "No. The booking price includes the priest's Dakshina and travel. Tips (extra Dakshina) are voluntary and completely up to your satisfaction/shraddha." },
        { q: "Do you offer refunds?", a: "If our service is not delivered as promised (e.g., priest no-show), we offer a 100% refund plus a complimentary ritual as an apology." }
    ],
    spiritual: [
        { q: "What is the significance of each ritual?", a: "Each ritual is a scientific method to align vibes. For example, 'Griha Pravesh' clears negative energy and invokes guardian deities to protect the home." },
        { q: "Are there auspicious dates I should consider?", a: "Yes, adhering to 'Muhurat' maximizes the benefit. Our calendar feature highlights these dates based on the Panchang." },
        { q: "Can non-Hindus attend?", a: "Vedavahini welcomes everyone. The spiritual energy of a Vedic ritual benefits all present, regardless of faith." },
        { q: "What is the role of dakshina?", a: "'Dakshina' is not just a fee; it is an offering of gratitude that completes the cycle of giving. It honors the knowledge and time of the Brahmin." }
    ]
};

const FAQ = () => {
    const [activeCategory, setActiveCategory] = useState('booking');
    const [openIndex, setOpenIndex] = useState(null);

    const toggleQuestion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="page-container faq-page">
            <div className="container">
                <header className="page-header text-center mb-16">
                    <h1 className="text-sacred">Common Questions & Guidance</h1>
                    <p className="subtitle">Everything you need to know about your spiritual journey with us.</p>
                </header>

                <div className="faq-layout grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Sidebar Categories */}
                    <div className="categories-sidebar sheet-layer p-4 h-fit sticky top-24">
                        <h3 className="font-bold mb-4 px-4 text-primary">Categories</h3>
                        <div className="flex flex-col gap-2">
                            {FAQ_CATEGORIES.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); }}
                                    className={`w-full text-left px-4 py-3 rounded-md flex items-center gap-3 transition-colors ${activeCategory === cat.id ? 'bg-primary text-white shadow-md' : 'hover:bg-orange-50 text-muted'}`}
                                >
                                    {cat.icon}
                                    <span>{cat.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* FAQ Accordion */}
                    <div className="faq-content col-span-1 md:col-span-3">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <h2 className="text-2xl font-serif text-sacred mb-6 border-b border-gray-200 pb-2">
                                {FAQ_CATEGORIES.find(c => c.id === activeCategory)?.label}
                            </h2>

                            <div className="accordion-list flex flex-col gap-4">
                                {FAQ_DATA[activeCategory].map((item, index) => (
                                    <div key={index} className="faq-item sheet-layer overflow-hidden border border-transparent hover:border-primary/20 transition-all">
                                        <button
                                            className="w-full flex justify-between items-center p-5 text-left font-semibold text-lg hover:text-primary transition-colors"
                                            onClick={() => toggleQuestion(index)}
                                        >
                                            {item.q}
                                            {openIndex === index ? <ChevronUp size={20} className="text-primary" /> : <ChevronDown size={20} className="text-muted" />}
                                        </button>
                                        <AnimatePresence>
                                            {openIndex === index && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-5 pt-0 text-muted leading-relaxed border-t border-dashed border-gray-200">
                                                        {item.a}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="text-center mt-20 p-8 bg-surface-warm rounded-lg border border-primary/20">
                    <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
                    <p className="text-muted mb-6">Our dedicated support team is here to help you via WhatsApp or Email.</p>
                    <Link to="/contact" className="btn btn-outline">Contact Support</Link>
                </div>
            </div>

            <style>{`
                .faq-page {
                    padding: 120px 0 var(--spacing-xl);
                }
                .sticky { position: sticky; }
                .top-24 { top: 6rem; }
                .h-fit { height: fit-content; }
            `}</style>
        </div>
    );
};

export default FAQ;
