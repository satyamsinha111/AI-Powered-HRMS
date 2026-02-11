'use client';

import { use } from 'react';
import Link from 'next/link';
import Tabs, { Tab } from '@/components/Tabs';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { employees } from '@/data/employees';
import { attendanceRecords } from '@/data/attendance';
import { leaveRequests, leaveBalances } from '@/data/leaves';
import { documents } from '@/data/documents';

export default function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return (
      <div className="p-12 max-w-[1400px] mx-auto">
        <p className="text-sm text-neutral-400">Employee not found</p>
      </div>
    );
  }

  const employeeAttendance = attendanceRecords.filter((a) => a.employeeId === id);
  const employeeLeaves = leaveRequests.filter((l) => l.employeeId === id);
  const employeeDocuments = documents.filter((d) => d.employeeId === id);
  const balance = leaveBalances[id] || { casual: 0, sick: 0, earned: 0 };

  const tabs: Tab[] = [
    {
      id: 'profile',
      label: 'Profile',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-x-16 gap-y-5">
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Name</label>
              <p className="text-sm text-neutral-900">{employee.name}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Email</label>
              <p className="text-sm text-neutral-900">{employee.email}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Role</label>
              <p className="text-sm text-neutral-900">{employee.role}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Department</label>
              <p className="text-sm text-neutral-900">{employee.department}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Manager</label>
              <p className="text-sm text-neutral-900">{employee.managerName || 'N/A'}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Join Date</label>
              <p className="text-sm text-neutral-900">{employee.joinDate}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Phone</label>
              <p className="text-sm text-neutral-900">{employee.phone}</p>
            </div>
            <div>
              <label className="block text-xs text-neutral-500 mb-1.5">Status</label>
              <Badge variant={employee.status === 'active' ? 'success' : 'warning'}>
                {employee.status.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'attendance',
      label: 'Attendance',
      content: (
        <Table
          columns={[
            { key: 'date', header: 'Date' },
            { key: 'checkIn', header: 'Check In' },
            { key: 'checkOut', header: 'Check Out' },
            {
              key: 'status',
              header: 'Status',
              render: (row) => {
                const variant = row.status === 'present' ? 'success' : 
                              row.status === 'leave' ? 'warning' : 'neutral';
                return <Badge variant={variant}>{row.status.toUpperCase()}</Badge>;
              },
            },
          ]}
          data={employeeAttendance}
        />
      ),
    },
    {
      id: 'leave',
      label: 'Leave',
      content: (
        <div className="space-y-12">
          <div>
            <h3 className="text-base font-medium mb-6">Leave Balance</h3>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-xs text-neutral-500 mb-2">Casual Leave</div>
                <div className="text-3xl font-light text-neutral-900">{balance.casual}</div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 mb-2">Sick Leave</div>
                <div className="text-3xl font-light text-neutral-900">{balance.sick}</div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 mb-2">Earned Leave</div>
                <div className="text-3xl font-light text-neutral-900">{balance.earned}</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base font-medium mb-6">Leave History</h3>
            <Table
              columns={[
                { key: 'type', header: 'Type', render: (row) => row.type.replace('_', ' ').toUpperCase() },
                { key: 'startDate', header: 'Start Date' },
                { key: 'endDate', header: 'End Date' },
                { key: 'days', header: 'Days' },
                {
                  key: 'status',
                  header: 'Status',
                  render: (row) => {
                    const variant = row.status === 'approved' ? 'success' : 
                                  row.status === 'pending' ? 'warning' : 'error';
                    return <Badge variant={variant}>{row.status.toUpperCase()}</Badge>;
                  },
                },
              ]}
              data={employeeLeaves}
            />
          </div>
        </div>
      ),
    },
    {
      id: 'documents',
      label: 'Documents',
      content: (
        <Table
          columns={[
            { key: 'name', header: 'Document Name' },
            { key: 'type', header: 'Type', render: (row) => row.type.replace('_', ' ').toUpperCase() },
            { key: 'uploadedOn', header: 'Uploaded On' },
          ]}
          data={employeeDocuments}
        />
      ),
    },
  ];

  return (
    <div className="p-12 max-w-[1400px] mx-auto">
      <div className="mb-10">
        <Link href="/employees" className="text-sm text-neutral-500 hover:text-neutral-900">
          ← Back to Employees
        </Link>
      </div>

      <div className="mb-12">
        <h1 className="text-2xl font-medium text-neutral-900">{employee.name}</h1>
        <p className="text-sm text-neutral-500 mt-2">{employee.role}</p>
      </div>

      <Tabs tabs={tabs} />
    </div>
  );
}
