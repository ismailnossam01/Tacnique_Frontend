import { describe, expect, it } from 'vitest';
import { hasErrors, validateUser } from './validation.js';

describe('validateUser', () => {
  it('requires all fields and a valid email address', () => {
    const errors = validateUser({
      firstName: '',
      lastName: '',
      email: 'not-an-email',
      department: '',
    });

    expect(errors).toMatchObject({
      firstName: 'First name is required.',
      lastName: 'Last name is required.',
      email: 'Enter a valid email address.',
      department: 'Department is required.',
    });
    expect(hasErrors(errors)).toBe(true);
  });

  it('accepts a complete user record', () => {
    const errors = validateUser({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      department: 'Research',
    });

    expect(errors).toEqual({});
    expect(hasErrors(errors)).toBe(false);
  });
});
