import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, AlertCircle, Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        subject: 'General Inquiry',
        callbackTime: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the data to your backend
        alert("Thank you! We have received your message and will connect with you shortly.");
        // Reset form or redirect
    };

    return (
        <div className="page-container contact-page">
            <div className="container">
                <header className="page-header text-center mb-16">
                    <h1 className="text-sacred">We Are Here For You</h1>
                    <p className="subtitle">Reach out with any question, big or small. We're honored to assist your spiritual journey.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">

                    {/* Contact Info Side */}
                    <div className="contact-info space-y-8">
                        {/* Emergency Section */}
                        <div className="sheet-layer p-6 border-l-4 border-red-400 bg-red-50/50">
                            <h3 className="flex items-center gap-2 text-red-600 font-bold text-lg mb-2">
                                <AlertCircle size={20} /> Emergency / Day-of Support
                            </h3>
                            <p className="text-sm text-gray-700 mb-4">
                                Facing an issue with a booking scheduled for today? Call our priority line immediately.
                            </p>
                            <a href="tel:+919876543210" className="text-red-700 font-bold text-xl hover:underline">
                                +91 98765 43210
                            </a>
                        </div>

                        <div className="sheet-layer p-8">
                            <h3 className="font-serif text-2xl text-sacred mb-6">Contact Details</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-orange-100 rounded-full text-primary">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800">Phone & WhatsApp</h4>
                                        <p className="text-muted text-sm mb-1">Mon-Sat, 9:00 AM - 8:00 PM</p>
                                        <a href="tel:+918888888888" className="text-primary font-semibold hover:underline block">+91 88888 88888</a>
                                        <a href="https://wa.me/918888888888" className="text-green-600 text-sm hover:underline flex items-center gap-1 mt-1">
                                            <MessageCircle size={14} /> Chat on WhatsApp
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-orange-100 rounded-full text-primary">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800">Email Us</h4>
                                        <p className="text-muted text-sm mb-1">We typically reply within 24 hours.</p>
                                        <a href="mailto:namaste@vedavahini.com" className="text-primary font-semibold hover:underline">namaste@vedavahini.com</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-orange-100 rounded-full text-primary">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800">Office Address</h4>
                                        <p className="text-muted">
                                            402, Sacred Spaces Building,<br />
                                            Veda Path, HSR Layout,<br />
                                            Bengaluru, Karnataka - 560102
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form Side */}
                    <div className="sheet-layer p-8">
                        <h3 className="font-serif text-2xl text-sacred mb-6">Send a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                        placeholder="Enter your name"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                        placeholder="10-digit mobile number"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                                    <select
                                        name="subject"
                                        className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white"
                                        onChange={handleChange}
                                    >
                                        <option>General Inquiry</option>
                                        <option>Booking Help</option>
                                        <option>Priest Availability Check</option>
                                        <option>Feedback</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Callback Time</label>
                                    <input
                                        type="text"
                                        name="callbackTime"
                                        className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                        placeholder="e.g., After 5 PM"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help?</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
                                    placeholder="Tell us about your requirements..."
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary w-full flex items-center justify-center gap-2">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </div>

                </div>

                {/* Map Section */}
                <div className="location-map h-[300px] w-full rounded-lg overflow-hidden sheet-layer p-2">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.750939525487!2d77.63845927515632!3d12.92372278738734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1461914238b5%3A0x6afd277ec42a0889!2sHSR%20Layout%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1703666000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Office Location"
                    ></iframe>
                </div>

            </div>

            <style>{`
                .contact-page {
                    padding: 120px 0 var(--spacing-xl);
                }
            `}</style>
        </div>
    );
};

export default Contact;
