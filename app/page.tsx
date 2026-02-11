'use client';

import { useRole } from '@/contexts/RoleContext';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { leaveRequests } from '@/data/leaves';
import { resumes } from '@/data/resumes';
import { employees } from '@/data/employees';
import { attendanceRecords } from '@/data/attendance';
import { leaveBalances } from '@/data/leaves';

export default function Dashboard() {
  const { currentRole, currentUserId } = useRole();

  if (currentRole === 'hr') {
    return <HRDashboard />;
  } else if (currentRole === 'manager') {
    return <ManagerDashboard userId={currentUserId} />;
  } else {
    return <EmployeeDashboard userId={currentUserId} />;
  }
}

function HRDashboard() {
  const pendingLeaves = leaveRequests.filter((l) => l.status === 'pending');
  const recentResumes = resumes.slice(0, 5);
  const onLeaveToday = employees.filter((e) => e.status === 'on_leave');

  return (
    <div className="p-12 max-w-[1400px] mx-auto">
      <h1 className="text-2xl font-medium text-neutral-900 mb-16">
        HR Dashboard
      </h1>

      <div className="space-y-16">
        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Pending Leave Approvals
          </h2>
          <Table
            columns={[
              { key: 'employeeName', header: 'Employee' },
              { key: 'type', header: 'Type', render: (row) => row.type.replace('_', ' ').toUpperCase() },
              { key: 'startDate', header: 'Start Date' },
              { key: 'endDate', header: 'End Date' },
              { key: 'days', header: 'Days' },
            ]}
            data={pendingLeaves}
          />
        </section>

        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Recent Resumes
          </h2>
          <Table
            columns={[
              { key: 'candidateName', header: 'Candidate' },
              { key: 'role', header: 'Role' },
              { key: 'experience', header: 'Experience' },
              { 
                key: 'aiScore', 
                header: 'AI Score',
                render: (row) => `${row.aiScore}/10`
              },
              { key: 'uploadedOn', header: 'Uploaded' },
            ]}
            data={recentResumes}
          />
        </section>

        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Employees on Leave Today
          </h2>
          <Table
            columns={[
              { key: 'name', header: 'Name' },
              { key: 'role', header: 'Role' },
              { key: 'department', header: 'Department' },
            ]}
            data={onLeaveToday}
          />
        </section>
      </div>
    </div>
  );
}

function ManagerDashboard({ userId }: { userId: string }) {
  const teamMembers = employees.filter((e) => e.managerId === userId);
  const teamOnLeave = teamMembers.filter((e) => e.status === 'on_leave');
  const pendingApprovals = leaveRequests.filter(
    (l) => l.status === 'pending' && teamMembers.some((t) => t.id === l.employeeId)
  );

  return (
    <div className="p-12 max-w-[1400px] mx-auto">
      <h1 className="text-2xl font-medium text-neutral-900 mb-16">
        Manager Dashboard
      </h1>

      <div className="space-y-16">
        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Team Members on Leave
          </h2>
          <Table
            columns={[
              { key: 'name', header: 'Name' },
              { key: 'role', header: 'Role' },
              { key: 'department', header: 'Department' },
            ]}
            data={teamOnLeave}
          />
        </section>

        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Pending Approvals
          </h2>
          <Table
            columns={[
              { key: 'employeeName', header: 'Employee' },
              { key: 'type', header: 'Type', render: (row) => row.type.replace('_', ' ').toUpperCase() },
              { key: 'startDate', header: 'Start Date' },
              { key: 'days', header: 'Days' },
              { key: 'reason', header: 'Reason' },
            ]}
            data={pendingApprovals}
          />
        </section>

        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Your Team
          </h2>
          <Table
            columns={[
              { key: 'name', header: 'Name' },
              { key: 'role', header: 'Role' },
              { 
                key: 'status', 
                header: 'Status',
                render: (row) => (
                  <Badge variant={row.status === 'active' ? 'success' : 'warning'}>
                    {row.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                )
              },
            ]}
            data={teamMembers}
          />
        </section>
      </div>
    </div>
  );
}

function EmployeeDashboard({ userId }: { userId: string }) {
  const todayAttendance = attendanceRecords.find(
    (a) => a.employeeId === userId && a.date === '2026-02-09'
  );
  const balance = leaveBalances[userId] || { casual: 0, sick: 0, earned: 0 };
  const myLeaves = leaveRequests.filter((l) => l.employeeId === userId);

  return (
    <div className="p-12 max-w-[1400px] mx-auto">
      <h1 className="text-2xl font-medium text-neutral-900 mb-16">
        Dashboard
      </h1>

      <div className="space-y-16">
        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Today&apos;s Attendance
          </h2>
          {todayAttendance ? (
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-500">Status</span>
                <Badge variant="success">{todayAttendance.status}</Badge>
              </div>
              {todayAttendance.checkIn && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-500">Check In</span>
                  <span className="text-sm text-neutral-900">{todayAttendance.checkIn}</span>
                </div>
              )}
              {todayAttendance.checkOut && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-500">Check Out</span>
                  <span className="text-sm text-neutral-900">{todayAttendance.checkOut}</span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-neutral-400">No attendance record for today</p>
          )}
        </section>

        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Leave Balance
          </h2>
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
        </section>

        <section>
          <h2 className="text-base font-medium text-neutral-900 mb-6">
            Recent Leave Requests
          </h2>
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
                }
              },
            ]}
            data={myLeaves}
          />
        </section>
      </div>
    </div>
  );
}
