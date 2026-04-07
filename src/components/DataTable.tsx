import { DataTableProps } from '../types';

/**
 * DataTable component — STUB
 *
 * This component currently renders data as a plain HTML table with no
 * interactivity. Your task is to implement the following features:
 *
 * 1. **Sorting**: Click a column header to sort by that column.
 *    - First click: ascending (asc)
 *    - Second click: descending (desc)
 *    - Third click: no sort (none) — return to original order
 *    - Show a visual indicator (e.g., arrow) for current sort direction
 *
 * 2. **Search / Filter**: Add a text input above the table.
 *    - Filter rows where ANY column value contains the search text
 *    - Search should be case-insensitive
 *    - The input should have aria-label="Search" or a visible label
 *
 * 3. **Pagination**: Add pagination controls below the table.
 *    - "Previous" and "Next" buttons
 *    - Display current page info (e.g., "Page 1 of 5")
 *    - Page size selector dropdown (options from pageSizes prop)
 *    - Disable Previous on first page, Next on last page
 *    - Reset to page 1 when search term or sort changes
 *
 * 4. **Loading State**: When `loading` prop is true, show a spinner/message
 *    instead of the table. Use text "Loading..." or a spinner element.
 *
 * 5. **Empty State**: When filtered data has 0 rows, show "No results found"
 *    instead of an empty table.
 *
 * IMPORTANT: Do not change the component's prop interface (DataTableProps<T>).
 * All features should work with any data shape, not just Employee.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  pageSizes = [10, 25, 50],
  defaultPageSize = 10,
}: DataTableProps<T>) {
  // TODO: Add state for sorting, search, and pagination

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {/* TODO: Add search input here */}

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          border: '1px solid #ddd',
        }}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: '12px 8px',
                  textAlign: 'left',
                  background: '#f5f5f5',
                  borderBottom: '2px solid #ddd',
                  cursor: col.sortable ? 'pointer' : 'default',
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {col.header}
                {/* TODO: Add sort direction indicator */}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              style={{
                borderBottom: '1px solid #eee',
                background: rowIndex % 2 === 0 ? 'white' : '#fafafa',
              }}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  style={{
                    padding: '10px 8px',
                    fontSize: 14,
                  }}
                >
                  {col.render
                    ? col.render(row[col.key], row)
                    : String(row[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* TODO: Add pagination controls here */}
    </div>
  );
}
