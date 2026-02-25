export default function TypeBadge({ type }) {
  if (!type) return null;
  return <span className={`type-badge type-${type}`}>{type}</span>;
}
