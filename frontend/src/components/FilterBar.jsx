const FILTERS = [
  { value: "", label: "All" },
  { value: "incomplete", label: "Active" },
  { value: "completed", label: "Done" },
];

export function FilterBar({ active, onChange, counts }) {
  return (
    <nav className="filter-bar">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`filter-bar__btn${active === value ? " filter-bar__btn--active" : ""}`}
          onClick={() => onChange(value)}
        >
          {label}
          {counts[value] !== undefined && (
            <span className="filter-bar__count">{counts[value]}</span>
          )}
        </button>
      ))}
    </nav>
  );
}
