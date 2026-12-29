import { Icon, navigate } from './shared.jsx';

export default function AccountSuccessPage() {
  return (
    <main className="login-page account-success-page">
      <section className="login-visual" aria-label="APX.ph account confirmation">
        <a className="login-wordmark" href="/login" onClick={(event) => { event.preventDefault(); navigate('/login'); }} aria-label="APX.ph home"><img src="/apx-logo.jpg" alt="APX logo" /><span>APX</span><small>.ph</small></a>
        <div className="login-visual-copy"><span className="section-kicker">B2B / 02</span><h1>Good work<br /><em>starts here</em><span className="title-dot">.</span></h1><p>A portal for partnerships and growth.</p></div>
        <div className="login-visual-footer"><span><i /> B2B</span><span>APX.ph</span></div>
      </section>
      <section className="login-panel" aria-label="Account confirmation">
        <div className="login-card account-success-card">
          <div className="account-success-icon"><Icon name="checkCircle" size={25} /></div>
          <div className="login-card-top"><span className="section-kicker">Account confirmed</span><span className="login-index">02 / 02</span></div>
          <h2>Your Account Has Been<br /><em>Successfully Created!</em></h2>
          <p className="login-intro">Thank you for registering. Your account is now confirmed, and you can log in to access your account.</p>
          <button className="login-submit account-success-login" type="button" onClick={() => navigate('/login')}>Login Here <Icon name="arrowRight" size={16} /></button>
        </div>
        <p className="login-panel-footer">Your APX.ph workspace is ready when you are.</p>
      </section>
    </main>
  );
}
