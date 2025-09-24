import AppFooter from '@/components/app-footer';
import AppHeader from '@/components/app-header';
import AuthGuard from '@/components/auth-guard';

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard role="user">
       <div className="min-h-screen flex flex-col">
        <AppHeader role="User" />
        <main className="flex-1">
            {children}
        </main>
        <AppFooter />
      </div>
    </AuthGuard>
  );
}
