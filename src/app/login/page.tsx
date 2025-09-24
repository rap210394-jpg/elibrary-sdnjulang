'use client';

import LoginForm from '@/components/login-form';
import Logo from '@/components/logo';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-accent/50 p-4">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center flex flex-col items-center">
          <Logo layout="vertical" />
          <CardTitle className="text-2xl font-bold font-headline pt-6">
            Selamat Datang Kembali
          </CardTitle>
          <CardDescription>
            Masukkan kredensial Anda untuk mengakses akun
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
