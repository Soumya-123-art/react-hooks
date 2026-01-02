import './Sidebar.css';

export default function Sidebar({ hooks, selectedHook, onSelectHook }) {
  const groups = {
    'Day 1 (Core)': hooks.filter(h => h.day === 1),
    'Day 2 (Structure + Performance)': hooks.filter(h => h.day === 2),
    'Day 3 (Advanced + Custom Hooks)': hooks.filter(h => h.day === 3),
  };

  return (
    <aside className="sidebar">
      {Object.entries(groups).map(([title, groupHooks]) => (
        groupHooks.length > 0 && (
          <div key={title} className="day-group">
            <h3>{title}</h3>
            {groupHooks.map(hook => (
              <button
                key={hook.id}
                className={selectedHook.id === hook.id ? 'active' : ''}
                onClick={() => onSelectHook(hook)}
              >
                {hook.name}
              </button>
            ))}
          </div>
        )
      ))}
    </aside>
  );
}