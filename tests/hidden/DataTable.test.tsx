import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DataTable } from '../../src/components/DataTable';
import { employees } from '../../src/data/employees';
import { ColumnDef, Employee } from '../../src/types';
import App from '../../src/App';

const columns: ColumnDef<Employee>[] = [
  { key: 'id', header: 'ID', sortable: true },
  { key: 'firstName', header: 'First Name', sortable: true },
  { key: 'lastName', header: 'Last Name', sortable: true },
  { key: 'department', header: 'Department', sortable: true },
  { key: 'salary', header: 'Salary', sortable: true },
  { key: 'status', header: 'Status', sortable: false },
];

describe('Sorting — Advanced', () => {
  it('sorts descending on second click', async () => {
    const user = userEvent.setup();
    render(<DataTable data={employees} columns={columns} defaultPageSize={50} />);

    // Click First Name twice for descending
    await user.click(screen.getByText('First Name'));
    await user.click(screen.getByText('First Name'));

    const rows = screen.getAllByRole('row');
    const firstDataRow = rows[1];
    // Descending: Zach or Xavier should be first
    expect(within(firstDataRow).getByText('Zach')).toBeInTheDocument();
  });

  it('returns to original order on third click', async () => {
    const user = userEvent.setup();
    render(<DataTable data={employees} columns={columns} defaultPageSize={50} />);

    // Click 3 times to cycle back to none
    await user.click(screen.getByText('First Name'));
    await user.click(screen.getByText('First Name'));
    await user.click(screen.getByText('First Name'));

    const rows = screen.getAllByRole('row');
    const firstDataRow = rows[1];
    // Should be back to original order: Alice is first
    expect(within(firstDataRow).getByText('Alice')).toBeInTheDocument();
  });

  it('sorts numeric columns correctly', async () => {
    const user = userEvent.setup();
    render(<DataTable data={employees} columns={columns} defaultPageSize={50} />);

    await user.click(screen.getByText('Salary'));

    const rows = screen.getAllByRole('row');
    const firstDataRow = rows[1];
    // Ascending: lowest salary first (Zach Morris at 60000)
    expect(within(firstDataRow).getByText('Zach')).toBeInTheDocument();
  });

  it('does not sort non-sortable columns', async () => {
    const user = userEvent.setup();
    render(<DataTable data={employees} columns={columns} defaultPageSize={50} />);

    // Get the first data row before clicking
    const rowsBefore = screen.getAllByRole('row');
    const firstNameBefore = within(rowsBefore[1]).getByText('Alice');

    // Click Status (sortable: false)
    await user.click(screen.getByText('Status'));

    const rowsAfter = screen.getAllByRole('row');
    // Order should not change
    expect(within(rowsAfter[1]).getByText('Alice')).toBeInTheDocument();
  });

  it('shows sort direction indicator', async () => {
    const user = userEvent.setup();
    render(<DataTable data={employees} columns={columns} />);

    const header = screen.getByText('First Name');
    await user.click(header);

    // Should contain some indicator character (arrow, triangle, etc.)
    const headerCell = header.closest('th');
    const text = headerCell?.textContent || '';
    // After clicking, the header text should include more than just "First Name"
    expect(text.length).toBeGreaterThan('First Name'.length);
  });
});

describe('Search — Advanced', () => {
  it('search is case-insensitive', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/search/i);
    await user.type(searchInput, 'engineering');

    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  it('search filters across multiple columns', async () => {
    const user = userEvent.setup();
    render(<DataTable data={employees} columns={columns} defaultPageSize={50} />);

    const searchInput = screen.getByLabelText(/search/i);
    await user.type(searchInput, 'San Francisco');

    // All San Francisco employees should show
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
    // Non-SF employees should not
    expect(screen.queryByText('Bob')).not.toBeInTheDocument();
  });

  it('shows empty state when search matches nothing', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/search/i);
    await user.type(searchInput, 'zzzznonexistent');

    expect(screen.getByText(/no results/i)).toBeInTheDocument();
  });

  it('resets pagination when search term changes', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Go to page 2
    const nextButton = screen.getByRole('button', { name: /next/i });
    await user.click(nextButton);
    expect(screen.getByText(/page 2/i)).toBeInTheDocument();

    // Now type a search term — should reset to page 1
    const searchInput = screen.getByLabelText(/search/i);
    await user.type(searchInput, 'A');
    expect(screen.getByText(/page 1/i)).toBeInTheDocument();
  });
});

describe('Pagination — Advanced', () => {
  it('changes page size via selector', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Find and change page size to 25
    const pageSizeSelect = screen.getByDisplayValue('10');
    await user.selectOptions(pageSizeSelect, '25');

    // Should now show 25 rows + 1 header
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(26);
  });

  it('disables next button on last page', async () => {
    const user = userEvent.setup();
    render(<App />);

    // With 50 employees and page size 10, there are 5 pages
    const nextButton = screen.getByRole('button', { name: /next/i });
    for (let i = 0; i < 4; i++) {
      await user.click(nextButton);
    }

    // On page 5, next should be disabled
    expect(nextButton).toBeDisabled();
  });

  it('shows correct page count', () => {
    render(<App />);
    // 50 employees / 10 per page = 5 pages
    expect(screen.getByText(/of 5/i)).toBeInTheDocument();
  });

  it('resets to page 1 when sort changes', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Go to page 2
    const nextButton = screen.getByRole('button', { name: /next/i });
    await user.click(nextButton);
    expect(screen.getByText(/page 2/i)).toBeInTheDocument();

    // Click a column header to sort — should reset to page 1
    await user.click(screen.getByText('First Name'));
    expect(screen.getByText(/page 1/i)).toBeInTheDocument();
  });

  it('page size change resets to page 1', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nextButton = screen.getByRole('button', { name: /next/i });
    await user.click(nextButton);

    const pageSizeSelect = screen.getByDisplayValue('10');
    await user.selectOptions(pageSizeSelect, '25');

    expect(screen.getByText(/page 1/i)).toBeInTheDocument();
  });
});

describe('Loading State', () => {
  it('shows loading message when loading is true', () => {
    render(
      <DataTable data={[]} columns={columns} loading={true} />
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('does not show table when loading', () => {
    render(
      <DataTable data={[]} columns={columns} loading={true} />
    );

    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });
});

describe('Edge Cases', () => {
  it('handles empty data array', () => {
    render(<DataTable data={[]} columns={columns} />);
    expect(screen.getByText(/no results/i)).toBeInTheDocument();
  });

  it('handles single row of data', () => {
    render(
      <DataTable
        data={[employees[0]]}
        columns={columns}
        defaultPageSize={10}
      />
    );

    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(2); // header + 1 data row

    // Pagination should show page 1 of 1
    expect(screen.getByText(/page 1 of 1/i)).toBeInTheDocument();

    // Both prev and next should be disabled
    expect(screen.getByRole('button', { name: /prev/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /next/i })).toBeDisabled();
  });

  it('works with custom render functions', () => {
    const customColumns: ColumnDef<Employee>[] = [
      { key: 'firstName', header: 'Name', sortable: true },
      {
        key: 'salary',
        header: 'Salary',
        sortable: true,
        render: (value) => `$${(value as number).toLocaleString()}`,
      },
    ];

    render(
      <DataTable data={employees.slice(0, 3)} columns={customColumns} />
    );

    expect(screen.getByText('$125,000')).toBeInTheDocument();
  });
});
