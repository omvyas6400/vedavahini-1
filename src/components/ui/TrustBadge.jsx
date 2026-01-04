import React from 'react';
import { ShieldCheck, Lock, Star, Award } from 'lucide-react';

const ICONS = {
    verified: ShieldCheck,
    secure: Lock,
    rating: Star,
    expert: Award
};

const TrustBadge = ({ type = 'verified', text, size = 'sm', className = '' }) => {
    const Icon = ICONS[type] || ShieldCheck;

    return (
        <div className={`trust-badge badge-${size} ${className} ${type}`}>
            <Icon size={size === 'sm' ? 14 : 18} />
            <span>{text}</span>
            <style>{`
                .trust-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    border-radius: 4px;
                    font-weight: 600;
                    white-space: nowrap;
                }
                
                .trust-badge.verified {
                    background: #E8F5E9;
                    color: #2E7D32;
                    border: 1px solid #C8E6C9;
                }

                .trust-badge.secure {
                    background: #E3F2FD;
                    color: #1565C0;
                    border: 1px solid #BBDEFB;
                }

                .trust-badge.expert {
                    background: #FFF3E0;
                    color: #E65100;
                    border: 1px solid #FFE0B2;
                }
                
                .badge-sm {
                    font-size: 0.75rem;
                    padding: 2px 6px;
                }
                
                .badge-md {
                    font-size: 0.85rem;
                    padding: 4px 10px;
                }
            `}</style>
        </div>
    );
};

export default TrustBadge;
