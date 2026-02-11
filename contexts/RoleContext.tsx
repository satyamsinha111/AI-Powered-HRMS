'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Role } from '@/types';

interface RoleContextType {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  currentUserId: string;
  currentUserName: string;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<Role>('employee');

  // Simulate different users based on role
  const getUserInfo = (role: Role) => {
    switch (role) {
      case 'hr':
        return { id: 'emp004', name: 'Sneha Reddy' };
      case 'manager':
        return { id: 'emp010', name: 'Priya Sharma' };
      case 'employee':
      default:
        return { id: 'emp001', name: 'Rajesh Kumar' };
    }
  };

  const userInfo = getUserInfo(currentRole);

  return (
    <RoleContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentUserId: userInfo.id,
        currentUserName: userInfo.name,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
