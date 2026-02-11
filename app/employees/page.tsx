'use client';

import { useRouter } from 'next/navigation';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { employees } from '@/data/employees';

export default function EmployeesPage() {
  const router = useRouter();

  return (
    <div className="p-12 max-w-[1400px] mx-auto">
      <div className="mb-12">
        <h1 className="text-2xl font-medium text-neutral-900">Employees</h1>
        <p className="text-sm text-neutral-500 mt-2">Manage employee information</p>
      </div>

      <Table
        columns={[
          { key: 'name', header: 'Name' },
          { key: 'role', header: 'Role' },
          { key: 'department', header: 'Department' },
          { key: 'managerName', header: 'Manager' },
          {
            key: 'status',
            header: 'Status',
            render: (row) => {
              const variant = row.status === 'active' ? 'success' : 
                            row.status === 'on_leave' ? 'warning' : 'neutral';
              return (
                <Badge variant={variant}>
                  {row.status.replace('_', ' ').toUpperCase()}
                </Badge>
              );
            },
          },
        ]}
        data={employees}
        onRowClick={(employee) => router.push(`/employees/${employee.id}`)}
      />
    </div>
  );
}
