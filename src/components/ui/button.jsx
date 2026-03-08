import React from 'react';

export function Button({ children, className = '', variant = 'default', size = 'default', disabled, onClick, type = 'button', ...props }) {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:opacity-50 disabled:pointer-events-none';

    const variantStyles = {
        default: 'bg-purple-600 text-white hover:bg-purple-700 rounded-lg',
        outline: 'border border-gray-300 bg-transparent hover:bg-gray-100 rounded-lg',
        ghost: 'hover:bg-gray-100 rounded-lg',
    };

    const sizeStyles = {
        default: 'h-10 px-4 py-2 text-sm',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${variantStyles[variant] || variantStyles.default} ${sizeStyles[size] || sizeStyles.default} ${className}`}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
}
