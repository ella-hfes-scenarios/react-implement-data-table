# Employee Directory — Implement DataTable Features

## Problem Statement

You have been given a React application that displays an employee directory using a generic `DataTable` component. The component currently renders a plain HTML table with no interactivity.

**Your task is to implement sorting, filtering, pagination, loading state, and empty state for the `DataTable` component.**

### Requirements

#### 1. Column Sorting
- Clicking a sortable column header sorts the table by that column
- Sort direction cycles: ascending -> descending -> none (original order)
- Display a visual indicator (arrow or similar) showing the current sort direction
- Only one column can be sorted at a time

#### 2. Search / Filter
- Add a text input above the table for searching
- Filter rows where ANY column value contains the search text
- Search must be case-insensitive
- The search input should be accessible (with a label or aria-label)

#### 3. Pagination
- Add "Previous" and "Next" buttons below the table
- Display current page info (e.g., "Page 1 of 5")
- Add a page size selector with options from the `pageSizes` prop (default: 10, 25, 50)
- Disable "Previous" on the first page and "Next" on the last page
- Reset to page 1 when the search term or sort changes

#### 4. Loading State
- When the `loading` prop is `true`, display "Loading..." instead of the table

#### 5. Empty State
- When the filtered data has 0 rows, display "No results found" instead of an empty table

### Constraints
- Do NOT change the `DataTableProps<T>` interface or the `ColumnDef<T>` interface
- The component must remain generic — it should work with any data shape, not just `Employee`
- Use only React built-in hooks (useState, useMemo, useCallback, etc.)
- No external libraries

### Files to Modify
- `src/components/DataTable.tsx` — This is the only file you need to change

### Running the App

```bash
npm install
npm run dev      # Start development server
npm test         # Run tests
```

Good luck!
