import { ArrowDown, ArrowUp, Pencil, Trash2 } from 'lucide-react';

const columns = [
  ['id', 'ID'],
  ['firstName', 'First Name'],
  ['lastName', 'Last Name'],
  ['email', 'Email'],
  ['department', 'Department'],
];

export default function UserTable({ users, sortConfig, onSort, onEdit, onDelete }) {
  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            {columns.map(([field, label]) => (
              <th key={field} scope="col">
                <button type="button" onClick={() => onSort(field)}>
                  {label}
                  {sortConfig.field === field && sortConfig.direction === 'asc' ? (
                    <ArrowUp size={14} aria-hidden="true" />
                  ) : null}
                  {sortConfig.field === field && sortConfig.direction === 'desc' ? (
                    <ArrowDown size={14} aria-hidden="true" />
                  ) : null}
                </button>
              </th>
            ))}
            <th scope="col" className="actions-column">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td data-label="ID">{user.id}</td>
              <td data-label="First Name">{user.firstName}</td>
              <td data-label="Last Name">{user.lastName}</td>
              <td data-label="Email">
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </td>
              <td data-label="Department">
                <span className="department-pill">{user.department}</span>
              </td>
              <td data-label="Actions">
                <div className="row-actions">
                  <button className="button compact secondary" type="button" onClick={() => onEdit(user)}>
                    <Pencil size={15} aria-hidden="true" />
                    Edit
                  </button>
                  <button className="button compact danger" type="button" onClick={() => onDelete(user)}>
                    <Trash2 size={15} aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
