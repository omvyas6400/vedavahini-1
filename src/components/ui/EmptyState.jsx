import React from 'react';
import Button from './Button';
import { Search, AlertCircle, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const ICONS = {
    search: Search,
    alert: AlertCircle,
    calendar: Calendar
};

const EmptyState = ({
    title = "No results found",
    message = "We couldn't find what you were looking for.",
    actionLabel,
    onAction,
    icon = 'search',
    className = ''
}) => {
    const Icon = ICONS[icon] || Search;

    return (
        <motion.div
            className={`empty-state-container ${className}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="empty-icon-wrapper">
                <Icon size={48} />
            </div>
            <h3 className="empty-title">{title}</h3>
            <p className="empty-message">{message}</p>

            {actionLabel && onAction && (
                <div className="empty-action">
                    <Button variant="outline" onClick={onAction}>
                        {actionLabel}
                    </Button>
                </div>
            )}

            <style>{`
                .empty-state-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 4rem 2rem;
                    text-align: center;
                    background: #fafafa;
                    border-radius: var(--radius-lg);
                    border: 1px dashed var(--color-border);
                    margin: 2rem 0;
                }

                .empty-icon-wrapper {
                    width: 80px;
                    height: 80px;
                    background: var(--color-bg-secondary);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-text-muted);
                    margin-bottom: 1.5rem;
                }

                .empty-title {
                    font-family: var(--font-family-serif);
                    font-size: 1.5rem;
                    color: var(--color-text-main);
                    margin-bottom: 0.5rem;
                }

                .empty-message {
                    color: var(--color-text-muted);
                    max-width: 400px;
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }
            `}</style>
        </motion.div>
    );
};

export default EmptyState;
