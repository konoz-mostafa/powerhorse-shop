import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log({ email, password, rememberMe });

    navigate('/admin/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Horsepower-LAB </h2>
          <p>OFFICIAL ADMINISTRATIVE LOG-IN</p>
        </div>
        
        <form className="login-form-box" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email"> EMAIL</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@bureau.com" 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="password"> PASSWORD</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required 
            />
          </div>

          <div className="login-options">
            {/* <label className="remember-me">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember This Device</span>
            </label> */}
          </div>

          <button type="submit" className="btn-submit">
            VERIFY CREDENTIALS
          </button>
        </form>

        <div className="login-footer">
          <p>© 1926-2026 GENERAL ADMINISTRATIVE BUREAU. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </div>
  );
}