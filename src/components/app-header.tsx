'use client';

import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import Logo from './logo';
import { LogOut } from 'lucide-react';

interface AppHeaderProps {
  role: 'Admin' | 'User';
}

export default function AppHeader({ role }: AppHeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-24 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <span className="font-semibold text-sm mr-auto md:mr-4">{role} Dashboard</span>
          <nav className="flex items-center">
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
