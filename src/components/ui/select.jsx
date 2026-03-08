import React, { useState, useRef, useEffect } from 'react';

export function Select({ children, value, onValueChange, ...props }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={ref} className="relative inline-block" {...props}>
            {React.Children.map(children, child => {
                if (!child) return null;
                if (child.type === SelectTrigger) {
                    return React.cloneElement(child, { onClick: () => setOpen(!open), value });
                }
                if (child.type === SelectContent) {
                    return open ? React.cloneElement(child, {
                        onSelect: (val) => {
                            onValueChange(val);
                            setOpen(false);
                        }
                    }) : null;
                }
                return child;
            })}
        </div>
    );
}

export function SelectTrigger({ children, className = '', onClick, value, ...props }) {
    return (
        <button
            type="button"
            className={`flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
            <svg className="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        </button>
    );
}

export function SelectValue({ placeholder }) {
    // The value is displayed via the parent
    return <span>{placeholder}</span>;
}

export function SelectContent({ children, onSelect, ...props }) {
    return (
        <div className="absolute top-full left-0 z-50 mt-1 min-w-[8rem] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg" {...props}>
            <div className="p-1 max-h-60 overflow-y-auto">
                {React.Children.map(children, child => {
                    if (!child) return null;
                    if (child.type === SelectItem) {
                        return React.cloneElement(child, { onSelect });
                    }
                    return child;
                })}
            </div>
        </div>
    );
}

export function SelectItem({ children, value, onSelect, ...props }) {
    return (
        <div
            className="relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors"
            onClick={() => onSelect?.(value)}
            {...props}
        >
            {children}
        </div>
    );
}
