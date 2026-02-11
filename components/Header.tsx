'use client';

import { useRole } from '@/contexts/RoleContext';
import Select from './Select';

export default function Header() {
  const { currentRole, setCurrentRole, currentUserName } = useRole();

  const roleOptions = [
    { value: 'hr', label: 'HR' },
    { value: 'manager', label: 'Manager' },
    { value: 'employee', label: 'Employee' },
  ];

  return (
    <header className="border-b border-neutral-100 px-8 py-6">
      <div className="flex items-center justify-between max-w-[1400px] mx-auto">
        <h1 className="text-base font-medium text-neutral-900">HRMS</h1>
        
        <div className="flex items-center gap-10">
          <div className="w-36">
            <Select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as any)}
              options={roleOptions}
            />
          </div>
          <div className="text-sm text-neutral-500">
            {currentUserName}
          </div>
        </div>
      </div>
    </header>
  );
}
