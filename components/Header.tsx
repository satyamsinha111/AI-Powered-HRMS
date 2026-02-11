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
    <header className="bg-white border-b border-outline-variant shadow-md-1 px-6 py-4">
      <div className="flex items-center justify-between max-w-[1400px] mx-auto">
        <h1 className="text-xl font-medium text-primary">HRMS</h1>
        
        <div className="flex items-center gap-6">
          <div className="w-36">
            <Select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as any)}
              options={roleOptions}
            />
          </div>
          <div className="text-sm text-outline font-medium">
            {currentUserName}
          </div>
        </div>
      </div>
    </header>
  );
}
