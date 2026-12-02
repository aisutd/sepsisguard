// Top bar: the page name, with the replay controls on the right on pages that use the clock (passed in by
// App.jsx as children). The one-line description sits underneath, across the
// full width, and a light divider line closes the whole bar.
// The page name appears only here, not again in the page body. (The logo is in
// the left navigation, NavSidebar.jsx, so it is not repeated here.)
// No developer status here: if the backend is down, the page itself says so
// and offers "Try Again" (StatusMessage.jsx).
function AppHeader({ title, description, children }) {
  return (
    <header className="app-header">
      <div className="header-titles">
        <div className="eyebrow">SepsisGuard <span>/</span> ICU Monitoring</div>
        <h1 className="header-title">{title}</h1>
        {description && <p className="header-desc">{description}</p>}
      </div>
      {children && <div className="header-tools">{children}</div>}
    </header>
  );
}

export default AppHeader;