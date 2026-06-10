import React from 'react';
import './Input.css';

const Input = React.forwardRef(({ 
  label, 
  icon, 
  trailingIcon, 
  error, 
  className = '', 
  ...props 
}, ref) => {
  return (
    <div className={`input-container ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrapper">
        {icon && <span className="input-icon-left">{icon}</span>}
        <input 
          ref={ref}
          className={`input-field ${icon ? 'has-icon-left' : ''} ${trailingIcon ? 'has-icon-right' : ''} ${error ? 'input-error' : ''}`}
          {...props} 
        />
        {trailingIcon && <span className="input-icon-right">{trailingIcon}</span>}
      </div>
      {error && <span className="input-error-msg">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
