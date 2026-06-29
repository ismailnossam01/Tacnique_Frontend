import { useEffect, useMemo, useState } from 'react';
import { Filter, Plus, RotateCcw } from 'lucide-react';
import { createUser, getUser, getUsers, removeUser, updateUser } from './api/usersApi.js';
import EmptyState from './components/EmptyState.jsx';
import FilterPanel from './components/FilterPanel.jsx';
import Pagination from './components/Pagination.jsx';
import UserFormModal from './components/UserFormModal.jsx';
import UserTable from './components/UserTable.jsx';
import { createEmptyUser, toApiUser, toDashboardUser } from './utils/userMapper.js';
import { applyUserFilters, hasActiveFilters, sortUsers } from './utils/userFilters.js';
import { hasErrors, validateUser } from './utils/validation.js';

const emptyFilters = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
};

export default function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(emptyFilters);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState({ field: 'id', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formMode, setFormMode] = useState(null);
  const [draftUser, setDraftUser] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        setIsLoading(true);
        setError('');
        const apiUsers = await getUsers();

        if (isMounted) {
          setUsers(apiUsers.map(toDashboardUser));
        }
      } catch {
        if (isMounted) {
          setError('Users could not be loaded. Please check your connection and try again.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const matchingUsers = applyUserFilters(users, searchTerm, filters);
    return sortUsers(matchingUsers, sortConfig);
  }, [users, searchTerm, filters, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const visibleUsers = filteredUsers.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters, pageSize]);

  function showNotice(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  }

  function openAddForm() {
    setDraftUser(createEmptyUser());
    setFormErrors({});
    setFormMode('add');
  }

  async function openEditForm(user) {
    setError('');
    setFormErrors({});

    try {
      const freshUser = user.id <= 10 ? toDashboardUser(await getUser(user.id)) : user;
      setDraftUser(freshUser);
      setFormMode('edit');
    } catch {
      setError('Could not fetch the latest user details. Please try again.');
    }
  }

  function closeForm() {
    setFormMode(null);
    setDraftUser(null);
    setFormErrors({});
  }

  function updateDraft(field, value) {
    setDraftUser((currentUser) => ({
      ...currentUser,
      [field]: value,
    }));
  }

  function handleSort(field) {
    setSortConfig((currentSort) => {
      if (currentSort.field !== field) {
        return { field, direction: 'asc' };
      }

      return {
        field,
        direction: currentSort.direction === 'asc' ? 'desc' : 'asc',
      };
    });
  }

  function updateFilter(field, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [field]: value,
    }));
  }

  function clearFilters() {
    setSearchTerm('');
    setFilters(emptyFilters);
  }

  async function saveUser(event) {
    event.preventDefault();

    const errors = validateUser(draftUser);
    setFormErrors(errors);

    if (hasErrors(errors)) {
      return;
    }

    try {
      setIsSaving(true);
      setError('');

      if (formMode === 'edit') {
        const savedUser = await updateUser(draftUser.id, toApiUser(draftUser));
        const normalizedUser = toDashboardUser({ ...savedUser, ...draftUser });

        setUsers((currentUsers) =>
          currentUsers.map((user) => (user.id === draftUser.id ? normalizedUser : user)),
        );
        showNotice('User details updated.');
      } else {
        const savedUser = await createUser(toApiUser(draftUser));
        const nextId = Math.max(0, ...users.map((user) => user.id)) + 1;
        const normalizedUser = toDashboardUser({
          ...savedUser,
          ...draftUser,
          id: savedUser.id || nextId,
        });

        setUsers((currentUsers) => [normalizedUser, ...currentUsers]);
        showNotice('User added to the dashboard.');
      }

      closeForm();
    } catch {
      setError('The user could not be saved. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteUser(user) {
    const shouldDelete = window.confirm(`Delete ${user.firstName} ${user.lastName}?`);

    if (!shouldDelete) {
      return;
    }

    try {
      setError('');
      await removeUser(user.id);
      setUsers((currentUsers) => currentUsers.filter((currentUser) => currentUser.id !== user.id));
      showNotice('User removed.');
    } catch {
      setError('The user could not be deleted. Please try again.');
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Tacnique assignment</p>
          <h1>User Management Dashboard</h1>
          <p>
            Manage team records with search, sorting, filters, pagination, validation, and
            JSONPlaceholder-backed requests.
          </p>
        </div>
        <button className="button primary hero__action" type="button" onClick={openAddForm}>
          <Plus size={18} aria-hidden="true" />
          Add user
        </button>
      </section>

      <section className="stats-grid" aria-label="Dashboard summary">
        <article>
          <span>Total users</span>
          <strong>{users.length}</strong>
        </article>
        <article>
          <span>Visible results</span>
          <strong>{filteredUsers.length}</strong>
        </article>
        <article>
          <span>Departments</span>
          <strong>{new Set(users.map((user) => user.department)).size}</strong>
        </article>
      </section>

      <section className="dashboard-panel">
        <div className="toolbar">
          <label className="search-field">
            <span>Search users</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search name, email, or department"
            />
          </label>

          <div className="toolbar__actions">
            <button
              className={`button secondary ${hasActiveFilters(filters) ? 'is-active' : ''}`}
              type="button"
              onClick={() => setIsFilterOpen((isOpen) => !isOpen)}
            >
              <Filter size={17} aria-hidden="true" />
              Filters
            </button>
            <button className="button secondary" type="button" onClick={clearFilters}>
              <RotateCcw size={17} aria-hidden="true" />
              Reset
            </button>
          </div>

          <FilterPanel
            filters={filters}
            isOpen={isFilterOpen}
            onChange={updateFilter}
            onClose={() => setIsFilterOpen(false)}
            onClear={clearFilters}
          />
        </div>

        {error ? <div className="alert alert--error">{error}</div> : null}
        {notice ? <div className="alert alert--success">{notice}</div> : null}

        {isLoading ? (
          <div className="loading-state">Loading users...</div>
        ) : visibleUsers.length > 0 ? (
          <>
            <UserTable
              users={visibleUsers}
              sortConfig={sortConfig}
              onSort={handleSort}
              onEdit={openEditForm}
              onDelete={deleteUser}
            />
            <Pagination
              currentPage={safeCurrentPage}
              pageSize={pageSize}
              totalItems={filteredUsers.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
            />
          </>
        ) : (
          <EmptyState onReset={clearFilters} />
        )}
      </section>

      {formMode ? (
        <UserFormModal
          user={draftUser}
          errors={formErrors}
          isSaving={isSaving}
          mode={formMode}
          onChange={updateDraft}
          onClose={closeForm}
          onSubmit={saveUser}
        />
      ) : null}
    </main>
  );
}
