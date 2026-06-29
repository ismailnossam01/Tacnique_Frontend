import { Save, UserPlus, X } from 'lucide-react';
import { createEmptyUser } from '../utils/userMapper.js';

const fields = [
  ['firstName', 'First name'],
  ['lastName', 'Last name'],
  ['email', 'Email'],
  ['department', 'Department'],
];

export default function UserFormModal({
  user,
  errors,
  isSaving,
  mode,
  onChange,
  onClose,
  onSubmit,
}) {
  const formUser = user ?? createEmptyUser();
  const title = mode === 'edit' ? 'Edit user' : 'Add user';

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
        <div className="modal__header">
          <div>
            <p className="eyebrow">{mode === 'edit' ? 'Update record' : 'New teammate'}</p>
            <h2 id="user-form-title">{title}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close form">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <div className="form-grid">
            {fields.map(([name, label]) => (
              <label className="field" key={name}>
                <span>{label}</span>
                <input
                  type={name === 'email' ? 'email' : 'text'}
                  value={formUser[name]}
                  onChange={(event) => onChange(name, event.target.value)}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                />
                {errors[name] ? (
                  <small id={`${name}-error`} className="field-error">
                    {errors[name]}
                  </small>
                ) : null}
              </label>
            ))}
          </div>

          <div className="modal__actions">
            <button className="button secondary" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="button primary" type="submit" disabled={isSaving}>
              {mode === 'edit' ? (
                <Save size={17} aria-hidden="true" />
              ) : (
                <UserPlus size={17} aria-hidden="true" />
              )}
              {isSaving ? 'Saving...' : mode === 'edit' ? 'Save changes' : 'Create user'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
