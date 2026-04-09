const FILTERS = ['all', 'pending', 'completed'];

function FilterBar({ current, onChange, counts }) {
  return (
    <div className="filter-bar">
      {FILTERS.map(f => (
        <button
          key={f}
          className={current === f ? 'active' : ''}
          onClick={() => onChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
          {counts[f] !== undefined && (
            <span className="count">{counts[f]}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
