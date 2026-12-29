import { useState } from 'react';
import { Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';

export default function RegisterPage({ onRegistered }) {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [resendState, setResendState] = useState('');
  const [loading, setLoading] = useState(false);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const authRedirectOrigin = import.meta.env.VITE_PUBLIC_SITE_URL || (['localhost', '127.0.0.1'].includes(window.location.hostname) ? 'https://apx.ph' : window.location.origin);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setResendState('');
    if (!supabase) { setError('Registration is not configured for this deployment.'); return; }
    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email.trim().toLowerCase(),
      password: form.password,
      options: { emailRedirectTo: `${authRedirectOrigin}/account-created`, data: { display_name: form.name.trim(), username: form.username.trim().toLowerCase().replace(/^@/, ''), profile_complete: false } }
    });
    setLoading(false);
    if (signUpError) { setError(signUpError.message); return; }
    if (data.session) onRegistered('/account-created');
    else setNotice('Your account was created. Check your email to confirm it, then return here to sign in.');
  };

  const resendVerification = async () => {
    const email = form.email.trim().toLowerCase();
    if (!supabase || !email) return;
    setResendState('sending');
    const { error: resendError } = await supabase.auth.resend({ type: 'signup', email });
    setResendState(resendError ? resendError.message : 'sent');
  };

  return (
    <main className="login-page register-page">
      <section className="login-visual" aria-label="APX.ph introduction">
        <a className="login-wordmark" href="/login" onClick={(event) => { event.preventDefault(); navigate('/login'); }} aria-label="APX.ph home"><img src="/apx-logo.jpg" alt="APX logo" /><span>APX</span><small>.ph</small></a>
        <div className="login-visual-copy"><span className="section-kicker">B2B / 01</span><h1>Make room<br /><em>for growth</em><span className="title-dot">.</span></h1><p>A portal for partnerships and growth.</p></div>
        <div className="login-visual-footer"><span><i /> B2B</span><span>APX.ph</span></div>
      </section>
      <section className="login-panel" aria-label="Create an APX.ph account">
        <div className="login-card">
          <div className="login-card-top"><span className="section-kicker">Open registration</span><span className="login-index">01 / 01</span></div>
          <h2>Create an<br /><em>account</em></h2>
          <p className="login-intro">Join the APX.ph B2B platform and complete your profile after signing in.</p>
          <form className="login-form" onSubmit={submit}>
            <label>Full name<input type="text" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Your name" autoComplete="name" required /></label>
            <label>Username<input type="text" value={form.username} onChange={(event) => update('username', event.target.value.replace(/\s/g, ''))} placeholder="yourusername" autoComplete="username" pattern="[A-Za-z0-9._-]+" required /></label>
            <label>Email address<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" autoComplete="email" required /></label>
            <label>Password<input type="password" minLength="8" value={form.password} onChange={(event) => update('password', event.target.value)} placeholder="At least 8 characters" autoComplete="new-password" required /></label>
            {error && <p className="login-error" role="alert">{error}</p>}
            {notice && <div className="login-feedback-group"><p className="login-success" role="status">{notice}</p><button className="login-resend-link" type="button" onClick={resendVerification} disabled={resendState === 'sending'}>{resendState === 'sending' ? 'Sending…' : 'Resend verification email'}</button>{resendState === 'sent' && <p className="login-feedback-success" role="status">A new verification email has been sent.</p>}{resendState && resendState !== 'sending' && resendState !== 'sent' && <p className="login-feedback-error" role="alert">{resendState}</p>}</div>}
            <button className="login-submit" type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'} {!loading && <Icon name="arrowRight" size={16} />}</button>
          </form>
          <button className="login-secondary-link" type="button" onClick={() => navigate('/login')}>Already have an account? Sign in</button>
        </div>
        <p className="login-panel-footer">By continuing, you agree to keep this network clear, useful, and kind.</p>
      </section>
    </main>
  );
}
