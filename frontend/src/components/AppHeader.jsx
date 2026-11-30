// Top bar: a small "SepsisGuard / ICU monitoring" line, the page name and a
// one-line description, then the replay controls on pages that use the clock
// (passed in by App.jsx as children). The page name appears only here, not
// again in the page body. (The logo is in the left navigation, NavSidebar.jsx.)
// No developer status here: if the backend is down, the page itself says so
// and offers "Try Again" (StatusMessage.jsx).
function AppHeader({ title, description, children }) {
  return (
    <header className="app-header">
      <div className="header-titles">
        <div className="eyebrow">SepsisGuard <span aria-hidden="true">/</span> ICU monitoring</div>
        <h1 className="header-title">{title}</h1>
        {description && <p className="header-desc">{description}</p>}
      </div>
      {children && <div className="header-tools">{children}</div>}
    </header>
  );
}

export default AppHeader;
