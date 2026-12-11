import { useEffect, useState } from 'react';
import { Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';

function AuthShell({ eyebrow, title, copy, children }) {
  return <main className="password-page"><section className="password-card"><div className="login-card-top"><span className="section-kicker">{eyebrow}</span><span className="login-index">APX.ph</span></div><h1>{title}</h1><p className="password-intro">{copy}</p>{children}</section></main>;
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setNotice('');
    setError('');
    if (!supabase) { setError('Authentication is not configured for this deployment.'); return; }
    setLoading(true);
    const redirectOrigin = import.meta.env.VITE_PUBLIC_SITE_URL || (['localhost', '127.0.0.1'].includes(window.location.hostname) ? 'https://apx.ph' : window.location.origin);
    const redirectTo = `${redirectOrigin}/reset-password`;
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo });
    setLoading(false);
    if (resetError) { setError(resetError.message); return; }
    setNotice('If an account exists for that email, a password reset link is on its way.');
  };

  return <AuthShell eyebrow="Account recovery" title={<>Reset your<br /><em>password</em><span className="title-dot">.</span></>} copy="Enter your account email and we’ll send you a secure link to choose a new password."><form className="password-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" required /></label>{error && <p className="login-error" role="alert">{error}</p>}{notice && <p className="login-success" role="status">{notice}</p>}<button className="login-submit" type="submit" disabled={loading}>{loading ? 'Sending link…' : 'Send reset link'} {!loading && <Icon name="arrowRight" size={16} />}</button></form><button className="login-secondary-link" type="button" onClick={() => navigate('/login')}>Back to sign in</button></AuthShell>;
}

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleRecovery = () => setError('');
    const subscription = supabase?.auth.onAuthStateChange((event) => { if (event === 'PASSWORD_RECOVERY') handleRecovery(); });
    return () => subscription?.data?.subscription?.unsubscribe();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    if (password.length < 8) { setError('Your new password must be at least 8 characters.'); return; }
    if (password !== confirmation) { setError('The passwords do not match.'); return; }
    if (!supabase) { setError('Authentication is not configured for this deployment.'); return; }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) { setError(updateError.message); return; }
    setNotice('Your password has been updated. You can now sign in with your new password.');
    await supabase.auth.signOut();
  };

  return <AuthShell eyebrow="Secure reset" title={<>Choose a new<br /><em>password</em><span className="title-dot">.</span></>} copy="Use a strong password you haven’t used elsewhere. This reset link is private to your account."><form className="password-form" onSubmit={submit}><label>New password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" autoComplete="new-password" required /></label><label>Confirm new password<input type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} placeholder="Repeat your password" autoComplete="new-password" required /></label>{error && <p className="login-error" role="alert">{error}</p>}{notice && <p className="login-success" role="status">{notice}</p>}<button className="login-submit" type="submit" disabled={loading || Boolean(notice)}>{loading ? 'Updating password…' : 'Update password'} {!loading && !notice && <Icon name="arrowRight" size={16} />}</button></form><button className="login-secondary-link" type="button" onClick={() => navigate('/login')}>Back to sign in</button></AuthShell>;
}
