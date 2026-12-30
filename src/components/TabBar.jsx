const TABS = [
  ['work', 'tab c-work', 'WORK.01'],
  ['experience', 'tab c-exp', 'EXP.02'],
  ['about', 'tab c-about', 'ABOUT.03'],
  ['contact', 'tab c-contact', 'CONTACT.04'],
];

// Folder-tab navigation shown on inner pages. The project detail page
// keeps the Work tab active, as in the built site.
export default function TabBar({ view, go }) {
  const activeTab = view === 'project' ? 'work' : view;
  return (
    <div className="tabbar">
      <div className="row">
        <div className="tabbar-nav-lead">
          <button className="brand" onClick={() => go('home')} aria-label="Back to home">
            ATHARV_SHINDE &gt;_
          </button>
          <button className="home-btn" onClick={() => go('home')} aria-label="Back to home">
            ← HOME
          </button>
        </div>
        <div className="tabbar-tabs">
          {TABS.map(([id, cls, label]) => (
            <button
              key={id}
              className={`${cls} ${activeTab === id ? 'active' : ''}`}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
