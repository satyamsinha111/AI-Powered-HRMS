'use client';

import { useRole } from '@/contexts/RoleContext';
import Table from '@/components/Table';
import { documents } from '@/data/documents';

export default function DocumentsPage() {
  const { currentRole, currentUserId } = useRole();

  let documentData = documents;

  if (currentRole === 'employee') {
    documentData = documents.filter(
      (d) => !d.employeeId || d.employeeId === currentUserId
    );
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-neutral-900">Documents</h1>
        <p className="text-sm text-outline mt-1">
          {currentRole === 'employee' 
            ? 'Your documents and company policies' 
            : 'Employee documents and company policies'}
        </p>
      </div>

      <div className="md-card-elevated rounded-md-lg p-6">
      <Table
        columns={[
          { key: 'name', header: 'Document Name' },
          { 
            key: 'type', 
            header: 'Type',
            render: (row) => row.type.replace('_', ' ').toUpperCase()
          },
          { key: 'uploadedBy', header: 'Uploaded By' },
          { key: 'uploadedOn', header: 'Uploaded On' },
        ]}
        data={documentData}
      />
      </div>
    </div>
  );
}
