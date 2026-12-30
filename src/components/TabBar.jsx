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
        <button className="brand" onClick={() => go('home')} aria-label="Back to index">
          ATHARV_SHINDE &gt;_
        </button>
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
  );
}
