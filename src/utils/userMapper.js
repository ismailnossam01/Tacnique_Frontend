export function splitDisplayName(name = '') {
  const [firstName = '', ...rest] = name.trim().split(/\s+/).filter(Boolean);

  return {
    firstName,
    lastName: rest.join(' '),
  };
}

export function toDashboardUser(apiUser) {
  const nameParts = splitDisplayName(apiUser.name);

  return {
    id: apiUser.id,
    firstName: apiUser.firstName ?? nameParts.firstName,
    lastName: apiUser.lastName ?? nameParts.lastName,
    email: apiUser.email ?? '',
    department: apiUser.department ?? apiUser.company?.name ?? '',
  };
}

export function toApiUser(user) {
  return {
    id: user.id,
    name: `${user.firstName} ${user.lastName}`.trim(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    department: user.department,
    company: {
      name: user.department,
    },
  };
}

export function createEmptyUser() {
  return {
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  };
}
