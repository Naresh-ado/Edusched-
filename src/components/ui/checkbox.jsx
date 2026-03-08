import React from 'react';

export function Checkbox({ checked, onCheckedChange, id, className = '', ...props }) {
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            id={id}
            className={`peer h-4 w-4 shrink-0 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white'
                } ${className}`}
            onClick={() => onCheckedChange?.(!checked)}
            {...props}
        >
            {checked && (
                <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            )}
        </button>
    );
}
