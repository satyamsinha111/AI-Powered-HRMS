'use client';

import { useState } from 'react';
import { useRole } from '@/contexts/RoleContext';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import Select from '@/components/Select';
import { leaveRequests, leaveBalances } from '@/data/leaves';
import { employees } from '@/data/employees';

export default function LeavePage() {
  const { currentRole, currentUserId } = useRole();
  const [isModalOpen, setIsModalOpen] = useState(false);

  let leaveData = leaveRequests;
  const balance = leaveBalances[currentUserId];

  if (currentRole === 'employee') {
    leaveData = leaveRequests.filter((l) => l.employeeId === currentUserId);
  } else if (currentRole === 'manager') {
    const teamMemberIds = employees
      .filter((e) => e.managerId === currentUserId)
      .map((e) => e.id);
    leaveData = leaveRequests.filter((l) => teamMemberIds.includes(l.employeeId));
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-neutral-900">Leave</h1>
          <p className="text-sm text-outline mt-1">Manage leave requests</p>
        </div>
        {currentRole === 'employee' && (
          <Button onClick={() => setIsModalOpen(true)}>
            Request Leave
          </Button>
        )}
      </div>

      {currentRole === 'employee' && balance && (
        <div className="mb-10">
          <div className="md-card-elevated rounded-md-lg p-6">
            <h2 className="text-base font-medium mb-4">Leave Balance</h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="rounded-md-sm bg-surface-container py-3 px-4">
                <div className="text-xs text-outline mb-1">Casual Leave</div>
                <div className="text-2xl font-medium text-neutral-900">{balance.casual}</div>
              </div>
              <div className="rounded-md-sm bg-surface-container py-3 px-4">
                <div className="text-xs text-outline mb-1">Sick Leave</div>
                <div className="text-2xl font-medium text-neutral-900">{balance.sick}</div>
              </div>
              <div className="rounded-md-sm bg-surface-container py-3 px-4">
                <div className="text-xs text-outline mb-1">Earned Leave</div>
                <div className="text-2xl font-medium text-neutral-900">{balance.earned}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="md-card-elevated rounded-md-lg p-6">
        <h2 className="text-base font-medium mb-6">
          {currentRole === 'hr' 
            ? 'All Leave Requests' 
            : currentRole === 'manager'
            ? 'Team Leave Requests'
            : 'Your Leave Requests'}
        </h2>
        <Table
          columns={[
            ...(currentRole !== 'employee' ? [{ key: 'employeeName', header: 'Employee' }] : []),
            { key: 'type', header: 'Type', render: (row) => row.type.replace('_', ' ').toUpperCase() },
            { key: 'startDate', header: 'Start Date' },
            { key: 'endDate', header: 'End Date' },
            { key: 'days', header: 'Days' },
            ...(currentRole !== 'employee'
              ? [{
                  key: 'reason',
                  header: 'Reason',
                  render: (row: { reason: string }) => (
                    <span title={row.reason}>
                      <span className="text-neutral-800">{row.reason}</span>
                      <span className="block text-xs text-primary-onContainer mt-0.5">
                        AI: {row.reason.length > 30 ? 'Personal/medical leave' : 'Short leave request'}
                      </span>
                    </span>
                  ),
                }]
              : [{ key: 'reason', header: 'Reason' }]),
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
          data={leaveData}
        />
      </div>

      <LeaveRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

function LeaveRequestModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only - no actual submission
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request Leave"
      footer={
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Submit Request
          </Button>
        </div>
      }
    >
      <form className="space-y-4">
        <Select
          label="Leave Type"
          options={[
            { value: 'casual', label: 'Casual Leave' },
            { value: 'sick', label: 'Sick Leave' },
            { value: 'earned', label: 'Earned Leave' },
            { value: 'unpaid', label: 'Unpaid Leave' },
          ]}
        />
        <Input label="Start Date" type="date" />
        <Input label="End Date" type="date" />
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1.5">
            Reason
          </label>
          <textarea
            className="w-full px-3 py-2.5 text-sm rounded-md-sm border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            rows={4}
          />
        </div>
      </form>
    </Modal>
  );
}
