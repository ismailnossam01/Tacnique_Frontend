import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';

const apiUsers = [
  {
    id: 1,
    name: 'Leanne Graham',
    email: 'leanne@example.com',
    company: { name: 'Engineering' },
  },
];

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('loads users and creates a new local dashboard record after the API responds', async () => {
    const fetchMock = vi.fn((url, options = {}) => {
      if (!options.method) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(apiUsers),
        });
      }

      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 11,
            ...JSON.parse(options.body),
          }),
      });
    });

    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    expect(await screen.findByText('Leanne')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /add user/i }));
    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: 'Grace' } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: 'Hopper' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'grace@example.com' } });
    fireEvent.change(screen.getByLabelText(/department/i), { target: { value: 'Platform' } });
    fireEvent.click(screen.getByRole('button', { name: /create user/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(await screen.findByText('Grace')).toBeInTheDocument();
    expect(screen.getByText('Platform')).toBeInTheDocument();
  });
});
