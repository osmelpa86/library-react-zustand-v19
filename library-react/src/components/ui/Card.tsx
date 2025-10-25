import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card = ({children, className = ''}: CardProps) => {
    return (
        <div className={`bg-gray-800 rounded-xl border border-green-500/20 shadow-lg ${className}`}>
            {children}
        </div>
    );
};

export const CardHeader = ({
                               children,
                               className = ''
                           }: { children: React.ReactNode; className?: string }) => {
    return (
        <div className={`p-6 border-b border-green-500/20 ${className}`}>
            {children}
        </div>
    );
};

export const CardContent = ({
                                children,
                                className = ''
                            }: { children: React.ReactNode; className?: string }) => {
    return (
        <div className={`p-6 ${className}`}>
            {children}
        </div>
    );
};