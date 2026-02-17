
import React from 'react';

const Input = ({ className = '', ...props }) => {
    return (
        <input
            className={`kn-input ${className}`}
            style={{
                display: 'block',
                width: '100%',
                height: 'var(--kn-input-height)',
                padding: '0 var(--kn-space-2)',
                fontFamily: 'var(--kn-font-sans)',
                fontSize: '1rem',
                color: 'var(--kn-text)',
                backgroundColor: '#fff',
                border: '1px solid var(--kn-border)',
                borderRadius: 'var(--kn-radius)',
                outline: 'none',
                transition: 'border-color var(--kn-transition)',
            }}
            onFocus={(e) => {
                e.currentTarget.style.borderColor = 'var(--kn-focus-ring)';
            }}
            onBlur={(e) => {
                e.currentTarget.style.borderColor = 'var(--kn-border)';
            }}
            {...props}
        />
    );
};

export default Input;
