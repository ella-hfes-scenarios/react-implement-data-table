import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';

describe('DataTable — Basic Rendering', () => {
  it('renders the employee directory title', () => {
    render(<App />);
    expect(screen.getByText('Employee Directory')).toBeInTheDocument();
  });

  it('renders table headers', () => {
    render(<App />);
    expect(screen.getByText('First Name')).toBeInTheDocument();
    expect(screen.getByText('Department')).toBeInTheDocument();
    expect(screen.getByText('Salary')).toBeInTheDocument();
  });

  it('renders employee data in the table', () => {
    render(<App />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Engineering')).toBeInTheDocument();
  });
});

describe('DataTable — Sorting', () => {
  it('sorts by first name ascending on header click', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText('First Name'));

    const rows = screen.getAllByRole('row');
    // First data row (index 1, header is 0) should be 'Alice' (alphabetically first)
    const firstDataRow = rows[1];
    expect(within(firstDataRow).getByText('Alice')).toBeInTheDocument();
  });
});

describe('DataTable — Search', () => {
  it('filters rows by search text', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/search/i);
    await user.type(searchInput, 'Engineering');

    // Only engineering employees should be visible
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.queryByText('Bob')).not.toBeInTheDocument();
  });
});

describe('DataTable — Pagination', () => {
  it('shows only 10 rows by default', () => {
    render(<App />);

    // Should show 10 data rows + 1 header row = 11 total
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(11);
  });

  it('shows page info', () => {
    render(<App />);
    expect(screen.getByText(/page 1/i)).toBeInTheDocument();
  });

  it('navigates to next page', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nextButton = screen.getByRole('button', { name: /next/i });
    await user.click(nextButton);

    expect(screen.getByText(/page 2/i)).toBeInTheDocument();
  });

  it('disables previous button on first page', () => {
    render(<App />);
    const prevButton = screen.getByRole('button', { name: /prev/i });
    expect(prevButton).toBeDisabled();
  });
});
