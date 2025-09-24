import AppFooter from '@/components/app-footer';
import AppHeader from '@/components/app-header';
import AuthGuard from '@/components/auth-guard';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard role="admin">
      <div className="min-h-screen flex flex-col">
        <AppHeader role="Admin" />
        <main className="flex-1">
            {children}
        </main>
        <AppFooter />
      </div>
    </AuthGuard>
  );
}
