import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = ({label, error, className = '', ...props}: InputProps) => {
    return (
        <div className="space-y-1">
            {label && (
                <label className="block text-sm font-medium text-green-400">
                    {label}
                </label>
            )}
            <input
                className={`
          w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg
          text-white placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
          transition-all duration-200
          ${error ? 'border-red-500 focus:ring-red-500' : ''}
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="text-red-400 text-sm">{error}</p>
            )}
        </div>
    );
};