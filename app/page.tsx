'use client';

import Link from 'next/link';
import { useRole } from '@/contexts/RoleContext';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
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

function AIInsightsCard({ insights, role }: { insights: string[]; role: string }) {
  return (
    <div className="md-card-elevated rounded-md-lg p-5 border-l-4 border-primary">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-primary-onContainer">AI Insights</h3>
        <Link href="/ai-assistant">
          <Button variant="ghost" size="sm">Ask AI</Button>
        </Link>
      </div>
      <ul className="space-y-2">
        {insights.map((text, i) => (
          <li key={i} className="text-sm text-neutral-800 flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HRDashboard() {
  const pendingLeaves = leaveRequests.filter((l) => l.status === 'pending');
  const recentResumes = resumes.slice(0, 5);
  const onLeaveToday = employees.filter((e) => e.status === 'on_leave');

  const pendingCount = pendingLeaves.length;
  const topResume = recentResumes[0];
  const aiInsights = [
    pendingCount > 0 ? `${pendingCount} leave request${pendingCount > 1 ? 's' : ''} pending approval` : null,
    topResume ? `Top candidate: ${topResume.candidateName} (AI ${topResume.aiScore}/10)` : null,
    onLeaveToday.length > 0 ? `${onLeaveToday.length} employee${onLeaveToday.length > 1 ? 's' : ''} on leave today` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <h1 className="text-2xl font-medium text-neutral-900 mb-8">
        HR Dashboard
      </h1>

      {aiInsights.length > 0 && (
        <section className="mb-10">
          <AIInsightsCard insights={aiInsights} role="hr" />
        </section>
      )}

      <div className="space-y-10">
        <section className="md-card-elevated rounded-md-lg p-6">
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

        <section className="md-card-elevated rounded-md-lg p-6">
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

        <section className="md-card-elevated rounded-md-lg p-6">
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

  const aiInsights = [
    pendingApprovals.length > 0 ? `${pendingApprovals.length} approval${pendingApprovals.length > 1 ? 's' : ''} pending` : null,
    teamOnLeave.length > 0 ? `${teamOnLeave.length} team member${teamOnLeave.length > 1 ? 's' : ''} on leave` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <h1 className="text-2xl font-medium text-neutral-900 mb-8">
        Manager Dashboard
      </h1>

      {aiInsights.length > 0 && (
        <section className="mb-10">
          <AIInsightsCard insights={aiInsights} role="manager" />
        </section>
      )}

      <div className="space-y-10">
        <section className="md-card-elevated rounded-md-lg p-6">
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

        <section className="md-card-elevated rounded-md-lg p-6">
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

        <section className="md-card-elevated rounded-md-lg p-6">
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

  const aiInsights = [
    todayAttendance ? `You checked in at ${todayAttendance.checkIn || '—'}` : 'No attendance recorded today',
    `Leave balance: ${balance.casual} casual, ${balance.sick} sick, ${balance.earned} earned`,
  ];

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <h1 className="text-2xl font-medium text-neutral-900 mb-8">
        Dashboard
      </h1>

      <section className="mb-10">
        <AIInsightsCard insights={aiInsights} role="employee" />
      </section>

      <div className="space-y-10">
        <section className="md-card-elevated rounded-md-lg p-6">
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

        <section className="md-card-elevated rounded-md-lg p-6">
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

        <section className="md-card-elevated rounded-md-lg p-6">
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
