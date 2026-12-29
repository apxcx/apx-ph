import React, { useState } from 'react';
import { Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';

export default function LoginPage({ onSuccess }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [resendEmail, setResendEmail] = useState('');
  const [resendState, setResendState] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError('Enter a username or email address and password to continue.');
      return;
    }
    setError('');
    setResendEmail('');
    setResendState('');
    if (!supabase) {
      setError('Authentication is not configured for this deployment. Please refresh after the site environment is updated.');
      return;
    }
    setLoading(true);
    const normalizedIdentifier = identifier.trim().toLowerCase();
    let loginEmail = normalizedIdentifier;
    if (!normalizedIdentifier.includes('@')) {
      let payload = {};
      let responseOk = false;
      try {
        const response = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'resolve-username', username: normalizedIdentifier }) });
        payload = await response.json().catch(() => ({}));
        responseOk = response.ok;
      } catch {
        payload = { error: 'Username sign-in is temporarily unavailable. Please use your email address or try again.' };
      }
      if (!responseOk || !payload.email) {
        setLoading(false);
        setError(payload.error || 'The username or email address is incorrect.');
        return;
      }
      loginEmail = payload.email;
    }
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password
    });
    setLoading(false);
    if (authError) {
      const unconfirmed = /confirm|verified|verification/i.test(authError.message);
      setError(authError.message === 'Invalid login credentials' ? 'The email or password is incorrect.' : authError.message);
      if (unconfirmed && loginEmail.includes('@')) setResendEmail(loginEmail);
      return;
    }
    onSuccess();
  };

  const resendVerification = async () => {
    if (!supabase || !resendEmail) return;
    setResendState('sending');
    const { error: resendError } = await supabase.auth.resend({ type: 'signup', email: resendEmail });
    setResendState(resendError ? resendError.message : 'sent');
  };

  return (
    <main className="login-page">
      <section className="login-visual" aria-label="APX.ph introduction">
        <a className="login-wordmark" href="/login" aria-label="APX.ph home">
          <img src="/apx-logo.jpg" alt="APX logo" /><span>APX</span><small>.ph</small>
        </a>
        <div className="login-visual-copy">
          <span className="section-kicker">B2B / 01</span>
          <h1>B2B<br /><em>Opportunities</em><span className="title-dot">.</span></h1>
          <p>A portal for partnerships and growth.</p>
        </div>
        <div className="login-visual-footer"><span><i /> B2B</span><span>APX.ph</span></div>
      </section>

      <section className="login-panel" aria-label="Sign in to APX.ph">
        <div className="login-card">
          <div className="login-card-top"><a className="login-home-link" href="/" onClick={(event) => { event.preventDefault(); navigate('/'); }}>← View opportunities</a><span className="login-index">01 / 01</span></div>
          <h2>Sign in to<br /><em>APX.ph</em></h2>
          <p className="login-intro">Enter your details to continue to your community workspace.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label>Username or email<input type="text" value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="admin or you@example.com" autoComplete="username" required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="current-password" required /></label>
            <button className="login-forgot-link" type="button" onClick={() => navigate('/forgot-password')}>Forgot password?</button>
            {error && <div className="login-feedback-group"><p className="login-error" role="alert">{error}</p>{resendEmail && <><button className="login-resend-link" type="button" onClick={resendVerification} disabled={resendState === 'sending'}>{resendState === 'sending' ? 'Sending…' : 'Resend verification email'}</button>{resendState === 'sent' && <p className="login-feedback-success" role="status">A new verification email has been sent.</p>}{resendState && resendState !== 'sending' && resendState !== 'sent' && <p className="login-feedback-error" role="alert">{resendState}</p>}</>}</div>}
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
