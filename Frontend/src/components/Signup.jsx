import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { signup, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const success = await signup(name, email, password, confirmPassword);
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
    gap: 'var(--space-sm)',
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
    marginTop: 'var(--space-sm)',
  };

  return (
    <div className="wrapper" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={handleSubmit} style={formStyles}>
        <h2 className="brand" style={{ textAlign: 'center', marginBottom: 'var(--space-sm)' }}>Sign Up</h2>
        
        {error && <div style={{ color: 'red', fontSize: 'var(--text-sm)', textAlign: 'center' }}>{error}</div>}

        <div>
          <label className="label" style={{ display: 'block' }}>Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            style={inputStyles}
            required 
          />
        </div>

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
            minLength="8"
            required 
          />
        </div>

        <div>
          <label className="label" style={{ display: 'block' }}>Confirm Password</label>
          <input 
            type="password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            style={inputStyles}
            minLength="8"
            required 
          />
        </div>

        <button type="submit" disabled={loading} style={buttonStyles}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>

        <div style={{ textAlign: 'center', fontSize: 'var(--text-sm)', marginTop: 'var(--space-xs)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Login</Link>
        </div>
      </form>
    </div>
  );
};

export default Signup;
