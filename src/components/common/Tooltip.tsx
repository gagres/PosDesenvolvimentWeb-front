import React, { useState } from 'react';

interface TooltipProps {
    content: string;
    children: React.ReactNode;
    className?: string;
}

export default function Tooltip({ content, children, className = '' }: TooltipProps) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div 
            className={`tooltip-container ${className}`}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            style={{ position: 'relative', display: 'inline-block' }}
        >
            {children}
            {isVisible && (
                <div 
                    className="tooltip-content"
                    style={{
                        position: 'absolute',
                        bottom: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: 'rgba(54, 54, 54, 0.95)',
                        color: 'white',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                        zIndex: 1000,
                        maxWidth: '300px',
                        whiteSpace: 'normal',
                        wordWrap: 'break-word',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                        marginBottom: '0.5rem'
                    }}
                >
                    {content}
                    <div 
                        style={{
                            position: 'absolute',
                            top: '100%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            borderLeft: '5px solid transparent',
                            borderRight: '5px solid transparent',
                            borderTop: '5px solid rgba(54, 54, 54, 0.95)'
                        }}
                    />
                </div>
            )}
        </div>
    );
}
