import React from 'react';

export function Badge({ children, className = '', variant = 'default', ...props }) {
    const variantStyles = {
        default: 'bg-purple-100 text-purple-700',
        outline: 'border border-gray-300 text-gray-700 bg-transparent',
        secondary: 'bg-gray-100 text-gray-700',
    };

    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant] || variantStyles.default} ${className}`}
            {...props}
        >
            {children}
        </span>
    );
}
