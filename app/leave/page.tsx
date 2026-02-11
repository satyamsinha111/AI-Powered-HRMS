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
    <div className="p-12 max-w-[1400px] mx-auto">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-neutral-900">Leave</h1>
          <p className="text-sm text-neutral-500 mt-2">Manage leave requests</p>
        </div>
        {currentRole === 'employee' && (
          <Button onClick={() => setIsModalOpen(true)}>
            Request Leave
          </Button>
        )}
      </div>

      {currentRole === 'employee' && balance && (
        <div className="mb-16">
          <h2 className="text-base font-medium mb-6">Leave Balance</h2>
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
      )}

      <div>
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
            { key: 'reason', header: 'Reason' },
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
            className="w-full px-3 py-2 text-base border border-neutral-300 focus:outline-none focus:ring-1 focus:ring-neutral-400 focus:border-neutral-400"
            rows={4}
          />
        </div>
      </form>
    </Modal>
  );
}
