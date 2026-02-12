'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Dashboard' },
  { href: '/employees', label: 'Employees' },
  { href: '/attendance', label: 'Attendance' },
  { href: '/leave', label: 'Leave' },
  { href: '/hiring', label: 'Hiring' },
  { href: '/documents', label: 'Documents' },
  { href: '/ai-assistant', label: 'AI Assistant' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 border-r border-outline-variant bg-white shadow-md-1 px-4 py-6">
      <nav className="space-y-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/' && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2.5 text-sm rounded-md-sm transition-colors ${
                isActive
                  ? 'bg-primary-container text-primary-onContainer font-medium'
                  : 'text-neutral-700 hover:bg-surface-container hover:text-neutral-900'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
