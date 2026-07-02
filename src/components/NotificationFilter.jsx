const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange }) {
  return (
    <div>
      {filters.map((type) => (
        <button
          key={type}
          onClick={() => onChange(type)}
        >
          {type}
        </button>
      ))}
    </div>
  );
}