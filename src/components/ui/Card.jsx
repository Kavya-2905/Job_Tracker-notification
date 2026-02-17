
import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`kn-card ${className}`}
      style={{
        backgroundColor: '#fff',
        border: '1px solid var(--kn-border)',
        borderRadius: 'var(--kn-radius)',
        padding: 'var(--kn-space-3)',
        // No drop shadows as per design spec
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
