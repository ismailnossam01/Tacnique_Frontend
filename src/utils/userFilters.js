const fields = ['firstName', 'lastName', 'email', 'department'];

function includesValue(source, value) {
  return source.toLowerCase().includes(value.trim().toLowerCase());
}

export function applyUserFilters(users, searchTerm, filters) {
  const search = searchTerm.trim().toLowerCase();

  return users.filter((user) => {
    const matchesSearch =
      !search ||
      fields.some((field) => String(user[field]).toLowerCase().includes(search));

    const matchesFilters = fields.every((field) => {
      const filterValue = filters[field]?.trim();
      return !filterValue || includesValue(String(user[field]), filterValue);
    });

    return matchesSearch && matchesFilters;
  });
}

export function sortUsers(users, sortConfig) {
  const sortedUsers = [...users];

  sortedUsers.sort((first, second) => {
    const firstValue = String(first[sortConfig.field]).toLowerCase();
    const secondValue = String(second[sortConfig.field]).toLowerCase();

    if (firstValue < secondValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (firstValue > secondValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  return sortedUsers;
}

export function hasActiveFilters(filters) {
  return fields.some((field) => Boolean(filters[field]?.trim()));
}

export const filterFields = fields;
