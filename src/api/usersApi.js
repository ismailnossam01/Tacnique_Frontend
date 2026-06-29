const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getUsers() {
  return request('/users');
}

export function getUser(userId) {
  return request(`/users/${userId}`);
}

export function createUser(user) {
  return request('/users', {
    method: 'POST',
    body: JSON.stringify(user),
  });
}

export function updateUser(userId, user) {
  return request(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(user),
  });
}

export function removeUser(userId) {
  return request(`/users/${userId}`, {
    method: 'DELETE',
  });
}
