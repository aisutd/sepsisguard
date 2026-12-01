import { PAGES } from "../pages";

// Left navigation for the whole app: a floating navy card with the
// SepsisGuard logo, one link per page (the current page is highlighted) and a
// short research note at the bottom.
// Props:
//   page        id of the page on screen (see pages.js)
//   onNavigate  called with a page id when a link is clicked
//   alertCount  patients alerting at the clock's hour, shown next to "Alerts"

// Simple line icons, one per page id (drawn inline, no icon library)
const ICONS = {
  ward: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  review: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></>,
  alerts: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
  track: <><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15 14" /></>,
  safety: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
};

function NavSidebar({ page, onNavigate, alertCount = 0 }) {
  return (
    <nav className="nav-sidebar" aria-label="Main">
      <div className="nav-brand">
        {/* Heartbeat logo */}
        <div className="brand-logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <polyline
              points="2,12 7,12 10,5 14,19 17,12 22,12"
              fill="none" stroke="currentColor" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <div className="nav-title" translate="no">Sepsis<span>Guard</span></div>
          <div className="brand-sub">ICU early warning</div>
        </div>
      </div>

      <ul className="nav-list">
        {PAGES.map((p) => {
          const active = p.id === page;
          return (
            <li key={p.id}>
              <button
                className={`nav-item${active ? " active" : ""}`}
                onClick={() => onNavigate(p.id)}
                aria-current={active ? "page" : undefined}
              >
                <svg className="nav-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"
                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[p.id]}
                </svg>
                <span>{p.label}</span>
                {p.id === "alerts" && alertCount > 0 && (
                  <span className="nav-count" aria-label={`${alertCount} alerts`}>{alertCount}</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="nav-foot">
        <span className="nav-foot-dot" aria-hidden="true" />
        <span>Research replay<br />Historical ICU data</span>
      </div>
    </nav>
  );
}

export default NavSidebar;
