'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Skeleton } from './ui/skeleton';

export default function AuthGuard({
  children,
  role: requiredRole,
}: {
  children: React.ReactNode;
  role: 'admin' | 'user';
}) {
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'authorized' | 'unauthorized'>('loading');

  useEffect(() => {
    // This code runs only on the client
    const userRole = localStorage.getItem('userRole');
    if (userRole === requiredRole) {
      setStatus('authorized');
    } else {
      router.replace('/login');
      // We don't set status to unauthorized immediately to avoid flashes
    }
  }, [requiredRole, router]);

  if (status === 'loading') {
    return (
        <div className="w-full h-screen p-8">
            <div className="flex items-center space-x-4 mb-8">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                ))}
            </div>
        </div>
    );
  }

  if (status === 'authorized') {
    return <>{children}</>;
  }

  return null;
}
