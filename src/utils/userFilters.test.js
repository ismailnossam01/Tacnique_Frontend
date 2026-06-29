import { describe, expect, it } from 'vitest';
import { applyUserFilters, sortUsers } from './userFilters.js';

const users = [
  {
    id: 2,
    firstName: 'Ervin',
    lastName: 'Howell',
    email: 'ervin@example.com',
    department: 'Product',
  },
  {
    id: 1,
    firstName: 'Leanne',
    lastName: 'Graham',
    email: 'leanne@example.com',
    department: 'Engineering',
  },
];

describe('user filters', () => {
  it('matches search terms across name, email, and department fields', () => {
    const result = applyUserFilters(users, 'engineer', {
      firstName: '',
      lastName: '',
      email: '',
      department: '',
    });

    expect(result).toHaveLength(1);
    expect(result[0].firstName).toBe('Leanne');
  });

  it('combines popup filters with the global search term', () => {
    const result = applyUserFilters(users, 'example', {
      firstName: 'er',
      lastName: '',
      email: '',
      department: 'prod',
    });

    expect(result).toEqual([users[0]]);
  });

  it('sorts users in the selected direction', () => {
    const result = sortUsers(users, { field: 'firstName', direction: 'asc' });

    expect(result.map((user) => user.firstName)).toEqual(['Ervin', 'Leanne']);
  });
});
