import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    to,
    onClick,
    className = '',
    icon: Icon,
    iconPosition = 'right',
    disabled = false,
    type = 'button',
    ...props
}) => {

    // Base styles
    const baseClass = `btn btn-${variant} ${className} ${disabled ? 'disabled' : ''}`;

    // Content with optional icon
    const content = (
        <>
            {Icon && iconPosition === 'left' && <Icon size={18} className="btn-icon-left" />}
            {children}
            {Icon && iconPosition === 'right' && <Icon size={18} className="btn-icon-right" />}
        </>
    );

    // Render as Link if 'to' prop exists
    if (to && !disabled) {
        return (
            <Link to={to} className={baseClass} {...props}>
                {content}
            </Link>
        );
    }

    // Render as Button
    return (
        <button
            type={type}
            className={baseClass}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {content}
        </button>
    );
};

export default Button;
