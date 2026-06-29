import { Check, RotateCcw, X } from 'lucide-react';
import { filterFields } from '../utils/userFilters.js';

const labels = {
  firstName: 'First name',
  lastName: 'Last name',
  email: 'Email',
  department: 'Department',
};

export default function FilterPanel({ filters, isOpen, onChange, onClose, onClear }) {
  if (!isOpen) return null;

  return (
    <div className="filter-popover" role="dialog" aria-label="Filter users">
      <div className="filter-popover__header">
        <div>
          <p className="eyebrow">Filters</p>
          <h2>Refine users</h2>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close filters">
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="filter-grid">
        {filterFields.map((field) => (
          <label className="field" key={field}>
            <span>{labels[field]}</span>
            <input
              type="text"
              value={filters[field]}
              onChange={(event) => onChange(field, event.target.value)}
              placeholder={`Filter by ${labels[field].toLowerCase()}`}
            />
          </label>
        ))}
      </div>

      <div className="filter-popover__footer">
        <button className="button secondary" type="button" onClick={onClear}>
          <RotateCcw size={17} aria-hidden="true" />
          Reset
        </button>
        <button className="button primary" type="button" onClick={onClose}>
          <Check size={17} aria-hidden="true" />
          Apply
        </button>
      </div>
    </div>
  );
}
