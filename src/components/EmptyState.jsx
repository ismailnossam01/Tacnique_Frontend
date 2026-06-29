import { RotateCcw } from 'lucide-react';

export default function EmptyState({ onReset }) {
  return (
    <section className="empty-state" aria-live="polite">
      <p className="eyebrow">No matches</p>
      <h2>No users found for the current view.</h2>
      <p>Try clearing the search term or relaxing the filters.</p>
      <button className="button secondary" type="button" onClick={onReset}>
        <RotateCcw size={17} aria-hidden="true" />
        Clear filters
      </button>
    </section>
  );
}
