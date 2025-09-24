'use client';

import Link from 'next/link';
import LoginForm from '@/components/login-form';
import Logo from '@/components/logo';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import AppFooter from '@/components/app-footer';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-accent/50">
        <div className="flex flex-1 flex-col items-center justify-center p-4">
            <div className="w-full sm:max-w-sm">
                <CardHeader className="text-center flex flex-col items-center">
                    <Logo layout="vertical" />
                </CardHeader>
                <Card className="w-full shadow-2xl">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl font-bold font-headline">
                            Selamat Datang Kembali
                        </CardTitle>
                        <CardDescription>
                            Masukkan kredensial Anda untuk mengakses akun
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <LoginForm />
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <div className="relative w-full">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                            Atau
                            </span>
                        </div>
                        </div>
                        <Button variant="outline" asChild className="w-full">
                        <Link href="/">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Kembali ke Halaman Utama
                        </Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
      <AppFooter />
    </div>
  );
}
