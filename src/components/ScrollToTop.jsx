import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Toggle visibility based on scroll position
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={scrollToTop}
                    className="scroll-to-top-btn"
                    aria-label="Scroll to top"
                >
                    <ArrowUp size={24} />
                    <style>{`
                        .scroll-to-top-btn {
                            position: fixed;
                            bottom: 2rem;
                            right: 2rem;
                            width: 50px;
                            height: 50px;
                            border-radius: 50%;
                            background: var(--color-primary);
                            color: white;
                            border: 2px solid white;
                            box-shadow: 0 4px 12px rgba(212, 128, 29, 0.3);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            cursor: pointer;
                            z-index: 999;
                            transition: background 0.3s;
                        }

                        .scroll-to-top-btn:hover {
                            background: var(--color-primary-light);
                            transform: translateY(-2px);
                        }

                        @media (max-width: 768px) {
                            .scroll-to-top-btn {
                                bottom: 1.5rem;
                                right: 1.5rem;
                                width: 44px;
                                height: 44px;
                            }
                        }
                    `}</style>
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
