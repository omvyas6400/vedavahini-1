import React, { useState, useEffect } from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OfflineBanner = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (isOnline) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="offline-banner"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
            >
                <div className="container banner-content">
                    <div className="banner-text">
                        <WifiOff size={18} />
                        <span>Unable to connect right now. Please check your internet connection.</span>
                    </div>
                    <button onClick={() => window.location.reload()} className="retry-link">
                        <RefreshCw size={14} /> Retry
                    </button>
                </div>
                <style>{`
                    .offline-banner {
                        background-color: var(--color-text-main);
                        color: white;
                        position: sticky;
                        top: 0;
                        z-index: 99999;
                    }
                    .banner-content {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        gap: 1.5rem;
                        padding: 0.75rem 1rem;
                        font-size: 0.9rem;
                    }
                    .banner-text {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                    }
                    .retry-link {
                        background: rgba(255,255,255,0.2);
                        border: none;
                        color: white;
                        padding: 4px 12px;
                        border-radius: 4px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        font-size: 0.8rem;
                        transition: background 0.2s;
                    }
                    .retry-link:hover {
                        background: rgba(255,255,255,0.3);
                    }
                `}</style>
            </motion.div>
        </AnimatePresence>
    );
};

export default OfflineBanner;
