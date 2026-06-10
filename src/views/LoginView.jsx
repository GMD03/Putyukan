import React from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './LoginView.css';

const LoginView = () => {
  return (
    <div className="login-view-container">
      <Card className="login-card" padding="large">
        <div className="login-header">
          <div className="login-logo-container">
            <img src="/Putyukan_Black (png).png" alt="Putyukan Logo" className="login-logo login-logo-light" />
            <img src="/Putyukan_White (png).png" alt="Putyukan Logo" className="login-logo login-logo-dark" />
          </div>
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign In to Putyukan</p>
        </div>

        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="superadmin@putyukan.ph"
            icon={<span className="material-icons">email</span>} 
          />
          
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            icon={<span className="material-icons">lock</span>}
            trailingIcon={<span className="material-icons">visibility</span>}
          />

          <Button type="submit" fullWidth className="login-submit-btn">
            Sign In to Workspace <span className="material-icons" style={{fontSize: '1rem', marginLeft: '4px'}}>arrow_forward</span>
          </Button>
        </form>

        <div className="login-footer">
          <p className="secure-text">SECURE PLATFORM</p>
          <p className="managed-text">Accounts are managed by the Superadmin.</p>
        </div>
      </Card>
    </div>
  );
};

export default LoginView;
