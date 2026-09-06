import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/');
    }
  };

  const formStyles = {
    maxWidth: '400px',
    margin: 'var(--space-xl) auto',
    padding: 'var(--space-md)',
    border: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
  };

  const inputStyles = {
    padding: 'var(--space-sm)',
    border: '1px solid var(--border)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-base)',
    width: '100%',
    outline: 'none',
  };

  const buttonStyles = {
    padding: 'var(--space-sm)',
    backgroundColor: 'var(--text)',
    color: 'var(--bg)',
    border: 'none',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    cursor: 'pointer',
    fontFamily: 'var(--font-sans)',
    fontWeight: '500',
  };

  return (
    <div className="wrapper" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={handleSubmit} style={formStyles}>
        <h2 className="brand" style={{ textAlign: 'center' }}>Login</h2>
        
        {error && <div style={{ color: 'red', fontSize: 'var(--text-sm)', textAlign: 'center' }}>{error}</div>}

        <div>
          <label className="label" style={{ display: 'block' }}>Email Address</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={inputStyles}
            required 
          />
        </div>

        <div>
          <label className="label" style={{ display: 'block' }}>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={inputStyles}
            required 
          />
        </div>

        <button type="submit" disabled={loading} style={buttonStyles}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <div style={{ textAlign: 'center', fontSize: 'var(--text-sm)' }}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Sign up</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
