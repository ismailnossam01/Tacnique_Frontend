# User Management Dashboard

A responsive React dashboard for the Tacnique front-end assignment. It uses JSONPlaceholder's `/users` endpoint to view, add, edit, and delete user records while keeping local UI state in sync with the simulated API responses.

## Features

- Fetches and displays users with ID, first name, last name, email, and department.
- Add, edit, and delete flows backed by `POST`, `PUT`, and `DELETE` requests.
- Edit flow fetches the latest record before opening the form.
- Search across name, email, and department.
- Sortable table columns.
- Filter popup for first name, last name, email, and department.
- Pagination with 10, 25, 50, and 100 row limits.
- Responsive table layout for mobile screens.
- Client-side validation and visible API error messages.
- Unit tests for validation, filtering/sorting, and the create-user flow.

## Tech Stack

- React 18
- Vite
- Fetch API
- Vitest and Testing Library

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://127.0.0.1:5173`.

## Available Scripts

```bash
npm run dev
npm run build
npm test
```

## Assumptions

- JSONPlaceholder returns `name` and `company.name`, so the app maps `name` into first and last name and uses `company.name` as department.
- JSONPlaceholder simulates writes instead of persisting them. The UI updates local state after successful add, edit, and delete requests so the dashboard behaves like a real admin tool during review.
- Newly added local users can be edited without fetching from `/users/:id` because JSONPlaceholder only has the original 10 users.

## Challenges and Improvements

The main challenge is that JSONPlaceholder does not persist changes and only returns 10 users. To keep the assignment realistic, successful API responses are reflected in local state, and pagination still supports larger limits for future data sources.

With more time, I would add route-level views for user details, richer optimistic update rollback, keyboard focus trapping in the modal, and end-to-end tests with Playwright.

## Suggested Commit History

If creating commits locally, a clean history would be:

1. `chore: scaffold vite react dashboard`
2. `feat: add user management workflows`
3. `test: cover validation filters and create flow`
4. `docs: add setup notes and assumptions`
# Tacnique_Frontend
