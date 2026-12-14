import NotifyForm from './NotifyForm.jsx';

export default function Home({ user }) {
  return (
    <div className="frame">
      <div className="content">
        <div className="brand-wrap">
          <svg className="logo" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-label="A2Z logo">
            <path d="M10 46 L10 30 Q10 18 22 18 L32 18 Q44 18 44 30 L44 46"/>
            <path d="M44 46 L54 46 L54 30 Q54 18 42 18"/>
            <circle cx="10" cy="46" r="2.6"/>
            <circle cx="54" cy="46" r="2.6"/>
          </svg>
          <div className="brand">A2Z Software Solutions</div>
          <nav className="account-nav" aria-label="account">
            {user ? (
              <a href="#/profile">My profile</a>
            ) : (
              <>
                <a href="#/login">Log in</a>
                <a className="primary" href="#/signup">Sign up</a>
              </>
            )}
          </nav>
        </div>

        <div className="badge-row" aria-label="technology focus">
          <span className="badge">AI Systems</span>
          <span className="badge">Cloud Apps</span>
          <span className="badge">Automation</span>
          <span className="badge">Custom Platforms</span>
        </div>

        <h1>We are building the next layer of digital operations.</h1>
        <p className="lede">From AI workflows to custom platforms, we create software systems that help ambitious brands automate faster, scale smarter, and launch with confidence.</p>

        <div className="status-bar">
          <div className="status-head">
            <span className="live"><span className="dot"></span>Build status</span>
            <span>50% live</span>
          </div>
          <div className="track" aria-label="build progress"></div>
          <div className="meta">
            <span>Prototype in motion</span>
            <span>Launch window: 2027 Q4</span>
          </div>
        </div>

        <NotifyForm />
      </div>

      <aside className="panel" aria-label="platform snapshot">
        <div className="mini-label">System overview</div>

        <div className="stats">
          <div className="stat">
            <strong>08</strong>
            <span>Core modules</span>
          </div>
          <div className="stat">
            <strong>24/7</strong>
            <span>Ops pipeline</span>
          </div>
          <div className="stat">
            <strong>2.4x</strong>
            <span>Faster delivery</span>
          </div>
          <div className="stat">
            <strong>99.9%</strong>
            <span>Uptime target</span>
          </div>
        </div>

        <div className="build-card">
          <div className="row">
            <span>Deployment</span>
            <span>Active</span>
          </div>
          <div className="value">Cloud-ready</div>
        </div>
      </aside>
    </div>
  );
}
