import { DataTable } from './components/DataTable';
import { employees } from './data/employees';
import { ColumnDef, Employee } from './types';

const columns: ColumnDef<Employee>[] = [
  { key: 'id', header: 'ID', sortable: true },
  { key: 'firstName', header: 'First Name', sortable: true },
  { key: 'lastName', header: 'Last Name', sortable: true },
  { key: 'email', header: 'Email', sortable: true },
  { key: 'department', header: 'Department', sortable: true },
  { key: 'title', header: 'Title', sortable: true },
  {
    key: 'salary',
    header: 'Salary',
    sortable: true,
    render: (value) => `$${(value as number).toLocaleString()}`,
  },
  { key: 'startDate', header: 'Start Date', sortable: true },
  { key: 'location', header: 'Location', sortable: true },
  { key: 'status', header: 'Status', sortable: true },
];

function App() {
  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: 20 }}>
      <h1>Employee Directory</h1>
      <p style={{ color: '#666', marginBottom: 20 }}>
        Browse, search, sort, and paginate through the employee directory.
      </p>
      <DataTable
        data={employees}
        columns={columns}
        defaultPageSize={10}
        pageSizes={[10, 25, 50]}
      />
    </div>
  );
}

export default App;
