import React from 'react';
import './Card.css';

const Card = ({ children, className = '', padding = 'normal', ...props }) => {
  return (
    <div className={`card card-pad-${padding} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
