import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import TestimonialCard from '../components/TestimonialCard';

const TESTIMONIALS_DATA = [
    {
        id: 1,
        name: "Rajesh & Priya Verma",
        ritual: "Griha Pravesh",
        location: "Mumbai",
        date: "October 2024",
        rating: 5,
        image: "https://images.unsplash.com/photo-1621801306386-8a509951664d?q=80&w=600&auto=format&fit=crop",
        quote: "We were worried about finding a genuine South Indian priest in Mumbai. Vedavahini connected us with Pandit Ramanujam, who conducted the entire Griha Pravesh with such authenticity. It felt like we were back home.",
        featured: true
    },
    {
        id: 2,
        name: "Anita Desai",
        ritual: "Satyanarayan Katha",
        location: "Pune",
        date: "Sept 2024",
        rating: 5,
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
        quote: "The best part was the explanation. The priest didn't just chant mantras; he explained the meaning of the Katha in Hindi, which my children really appreciated.",
        featured: false
    },
    {
        id: 3,
        name: "Suresh Menon",
        ritual: "Navagraha Shanti",
        location: "Bangalore",
        date: "Nov 2024",
        rating: 5,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
        quote: "I was going through a tough phase and needed this pooja. The booking was seamless, and the priest came with all the samagri. Very professional service.",
        featured: false
    },
    {
        id: 4,
        name: "Meera & Amit",
        ritual: "Vivah Sanskar",
        location: "Delhi",
        date: "Dec 2024",
        rating: 5,
        image: "https://images.unsplash.com/photo-1595954483754-0ba65d8c6b77?q=80&w=600&auto=format&fit=crop",
        quote: "Vedavahini handled our wedding rituals. Panditji was punctual and very respectful of our time constraints while not skipping any important vidhi.",
        featured: false
    },
    {
        id: 5,
        name: "Kavita R.",
        ritual: "Ganesh Pooja",
        location: "Hyderabad",
        date: "Aug 2024",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1588514589081-306917cba561?q=80&w=600&auto=format&fit=crop",
        quote: "Highly recommended for working professionals. Hassle-free experience.",
        featured: false
    }
];

const FILTERS = ["All", "Griha Pravesh", "Satyanarayan Katha", "Vivah Sanskar", "Remedial"];

const Testimonials = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredTestimonials = activeFilter === "All"
        ? TESTIMONIALS_DATA
        : TESTIMONIALS_DATA.filter(t => t.ritual.includes(activeFilter) || (activeFilter === "Remedial" && ["Navagraha Shanti", "Ganesh Pooja"].includes(t.ritual)));

    const featuredTestimonial = TESTIMONIALS_DATA.find(t => t.featured);

    return (
        <div className="page-container testimonials-page">
            <div className="container">
                <header className="page-header text-center mb-16">
                    <h1 className="text-sacred">Stories of Faith & Tradition</h1>
                    <p className="subtitle">Real experiences from families we've had the honor to serve.</p>
                </header>

                {/* Featured Section */}
                <div className="sheet-layer p-8 mb-16 featured-card relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-primary/10">
                        <Quote size={120} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
                        <div className="featured-img-wrapper rounded-lg overflow-hidden h-full min-h-[300px]">
                            <img src={featuredTestimonial.image} alt={featuredTestimonial.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="featured-content">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-3 py-1 bg-primary text-white text-xs rounded-full uppercase tracking-wider">Featured Story</span>
                                <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                            </div>
                            <h2 className="text-2xl font-serif text-sacred mb-4">"{featuredTestimonial.quote}"</h2>
                            <div className="author-info">
                                <h4 className="font-bold text-lg">{featuredTestimonial.name}</h4>
                                <p className="text-muted text-sm flex items-center gap-2">
                                    <MapPin size={14} /> {featuredTestimonial.location} • {featuredTestimonial.ritual}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {FILTERS.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full border transition-all ${activeFilter === filter ? 'bg-primary text-white border-primary' : 'bg-transparent border-gray-300 text-muted hover:border-primary'}`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredTestimonials.map(item => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={item.id}
                            >
                                <TestimonialCard
                                    name={item.name}
                                    ritual={item.ritual}
                                    date={item.date}
                                    rating={item.rating}
                                    quote={item.quote}
                                    image={item.image}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* CTA */}
                <div className="text-center mt-20 p-12 bg-surface-warm rounded-lg border border-primary/20">
                    <h2 className="text-2xl font-serif text-sacred mb-4">Ready to Create Your Own Sacred Memory?</h2>
                    <p className="text-muted mb-8 max-w-2xl mx-auto">Join hundreds of satisfied families who trust Vedavahini for their spiritual journey.</p>
                    <Link to="/book-priest" className="btn btn-primary large-btn">Book Your Ritual Today</Link>
                </div>
            </div>

            <style>{`
                .testimonials-page {
                    padding: 120px 0 var(--spacing-xl);
                }
                .bg-surface-warm {
                    background-color: var(--color-surface); /* or a slightly warmer tint if available */
                }
            `}</style>
        </div>
    );
};

export default Testimonials;
