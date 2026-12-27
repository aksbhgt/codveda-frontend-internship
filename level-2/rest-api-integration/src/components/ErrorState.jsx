import { RotateCcw } from 'lucide-react';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state" role="alert">
      <h3>We couldn’t open that shelf</h3>
      <p>{message}</p>
      <button type="button" className="button" onClick={onRetry}>
        <RotateCcw size={16} aria-hidden="true" /> Try again
      </button>
    </div>
  );
}
