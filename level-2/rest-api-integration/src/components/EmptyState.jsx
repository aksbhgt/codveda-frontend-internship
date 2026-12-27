export default function EmptyState({ title, message, children }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      <p>{message}</p>
      {children}
    </div>
  );
}
