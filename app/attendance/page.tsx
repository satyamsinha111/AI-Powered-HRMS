'use client';

import { useRole } from '@/contexts/RoleContext';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { attendanceRecords } from '@/data/attendance';
import { employees } from '@/data/employees';

export default function AttendancePage() {
  const { currentRole, currentUserId } = useRole();

  let attendanceData = attendanceRecords;

  if (currentRole === 'employee') {
    attendanceData = attendanceRecords.filter((a) => a.employeeId === currentUserId);
  } else if (currentRole === 'manager') {
    const teamMemberIds = employees
      .filter((e) => e.managerId === currentUserId)
      .map((e) => e.id);
    attendanceData = attendanceRecords.filter((a) => teamMemberIds.includes(a.employeeId));
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-neutral-900">Attendance</h1>
        <p className="text-sm text-outline mt-1">
          {currentRole === 'employee' 
            ? 'Your attendance records' 
            : currentRole === 'manager'
            ? 'Team attendance records'
            : 'Employee attendance records'}
        </p>
      </div>

      <div className="md-card-elevated rounded-md-lg p-6">
      <Table
        columns={[
          ...(currentRole !== 'employee' ? [{ key: 'employeeName', header: 'Employee' }] : []),
          { key: 'date', header: 'Date' },
          { key: 'checkIn', header: 'Check In', render: (row) => row.checkIn || '-' },
          { key: 'checkOut', header: 'Check Out', render: (row) => row.checkOut || '-' },
          {
            key: 'status',
            header: 'Status',
            render: (row) => {
              const variant = row.status === 'present' ? 'success' : 
                            row.status === 'leave' ? 'warning' : 
                            row.status === 'half_day' ? 'info' : 'neutral';
              return <Badge variant={variant}>{row.status.replace('_', ' ').toUpperCase()}</Badge>;
            },
          },
        ]}
        data={attendanceData}
      />
      </div>
    </div>
  );
}
