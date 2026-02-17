
import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 'var(--kn-button-height)',
        padding: '0 var(--kn-space-3)',
        borderRadius: 'var(--kn-radius)',
        fontFamily: 'var(--kn-font-sans)',
        fontWeight: 500,
        fontSize: '0.9375rem',
        cursor: 'pointer',
        transition: 'all var(--kn-transition)',
        border: '1px solid transparent',
        outline: 'none',
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--kn-accent)',
            color: '#fff',
            borderColor: 'var(--kn-accent)',
        },
        secondary: {
            backgroundColor: 'transparent',
            color: 'var(--kn-accent)',
            borderColor: 'var(--kn-accent)',
        },
    };

    const style = { ...baseStyle, ...variants[variant] };

    return (
        <button
            className={`kn-btn kn-btn--${variant} ${className}`}
            style={style}
            onMouseEnter={(e) => {
                if (variant === 'primary') {
                    e.currentTarget.style.backgroundColor = '#6e0000'; // Darker red
                    e.currentTarget.style.borderColor = '#6e0000';
                } else {
                    e.currentTarget.style.backgroundColor = 'rgba(139, 0, 0, 0.05)';
                }
            }}
            onMouseLeave={(e) => {
                if (variant === 'primary') {
                    e.currentTarget.style.backgroundColor = 'var(--kn-accent)';
                    e.currentTarget.style.borderColor = 'var(--kn-accent)';
                } else {
                    e.currentTarget.style.backgroundColor = 'transparent';
                }
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
