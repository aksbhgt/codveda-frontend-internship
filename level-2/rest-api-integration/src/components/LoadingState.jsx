export default function LoadingState({ label = 'Loading books', count = 8 }) {
  return (
    <div role="status">
      <span className="sr-only">{label}…</span>
      <div className="book-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton cover" />
            <div className="skeleton line" />
            <div className="skeleton line short" />
          </div>
        ))}
      </div>
    </div>
  );
}
