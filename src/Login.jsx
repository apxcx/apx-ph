import React, { useState } from 'react';
import { Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';

export default function LoginPage({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Enter a username or email address and password to continue.');
      return;
    }
    setError('');
    if (!supabase) {
      setError('Authentication is not configured for this deployment. Please refresh after the site environment is updated.');
      return;
    }
    setLoading(true);
    const identifier = email.trim().toLowerCase();
    const loginEmail = identifier.includes('@') ? identifier : `${identifier}@apx.ph`;
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password
    });
    setLoading(false);
    if (authError) {
      setError(authError.message === 'Invalid login credentials' ? 'The email or password is incorrect.' : authError.message);
      return;
    }
    onSuccess();
  };

  return (
    <main className="login-page">
      <section className="login-visual" aria-label="APX.ph introduction">
        <a className="login-wordmark" href="/login" aria-label="APX.ph home">
          <span>APX</span><small>.ph</small>
        </a>
        <div className="login-visual-copy">
          <span className="section-kicker">Business Network / 01</span>
          <h1>B2B<br /><em>Opportunities</em><span className="title-dot">.</span></h1>
          <p>A portal for partnerships and growth.</p>
        </div>
        <div className="login-visual-footer"><span><i /> Business Network</span><span>APX.ph</span></div>
      </section>

      <section className="login-panel" aria-label="Sign in to APX.ph">
        <div className="login-card">
          <div className="login-card-top"><span className="section-kicker">Welcome back</span><span className="login-index">01 / 01</span></div>
          <h2>Sign in to<br /><em>APX.ph</em></h2>
          <p className="login-intro">Enter your details to continue to your community workspace.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label>Username or email<input type="text" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin or you@example.com" autoComplete="username" required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="current-password" required /></label>
            <button className="login-forgot-link" type="button" onClick={() => navigate('/forgot-password')}>Forgot password?</button>
            {error && <p className="login-error" role="alert">{error}</p>}
            <button className="login-submit" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Continue to APX.ph'} {!loading && <Icon name="arrowRight" size={16} />}</button>
          </form>
          <div className="login-note"><Icon name="checkCircle" size={15} /><span>Your session is securely managed by Supabase. No credentials are stored in this app.</span></div>
          <button className="login-secondary-link" type="button" onClick={() => navigate('/register')}>Create an account <Icon name="arrowRight" size={14} /></button>
        </div>
        <p className="login-panel-footer">By continuing, you agree to keep this community clear, useful, and kind.</p>
      </section>
    </main>
  );
}
