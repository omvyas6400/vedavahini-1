import React from 'react';
import { Om } from './SacredIcons';
import { motion } from 'framer-motion';

const Loader = ({ message = "Loading..." }) => {
    return (
        <div className="loader-container">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "linear"
                }}
                className="loader-icon"
            >
                <div className="om-wrapper">
                    <Om size={48} />
                </div>
            </motion.div>
            <motion.p
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    repeatType: "reverse"
                }}
                className="loader-text"
            >
                {message}
            </motion.p>

            <style>{`
                .loader-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    min-height: 200px;
                }
                .loader-icon {
                    margin-bottom: 1.5rem;
                    color: var(--color-primary);
                    position: relative;
                }
                /* Optional: Add a subtle glow or ring behind the Om */
                .loader-icon::before {
                    content: '';
                    position: absolute;
                    top: -10px;
                    left: -10px;
                    right: -10px;
                    bottom: -10px;
                    border: 2px dashed rgba(212, 128, 29, 0.2);
                    border-radius: 50%;
                }
                .loader-text {
                    font-family: var(--font-family-serif);
                    color: var(--color-text-muted);
                    font-size: 1.1rem;
                    letter-spacing: 0.02em;
                }
            `}</style>
        </div>
    );
};

export default Loader;
