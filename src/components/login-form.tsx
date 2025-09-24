'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyRound, User, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        localStorage.setItem('userRole', 'admin');
        toast({ title: 'Berhasil', description: 'Masuk sebagai admin.' });
        router.push('/admin');
      } else if (username === 'user' && password === 'user') {
        localStorage.setItem('userRole', 'user');
        toast({ title: 'Berhasil', description: 'Masuk sebagai pengguna.' });
        router.push('/user');
      } else {
        toast({
          variant: 'destructive',
          title: 'Gagal Masuk',
          description: 'Nama pengguna atau kata sandi tidak valid.',
        });
        setLoading(false);
      }
    }, 500);
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="username">Nama Pengguna</Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="username"
            type="text"
            placeholder="admin atau user"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Kata Sandi</Label>
        <div className="relative">
          <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="password"
            type="password"
            placeholder="*****"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
       <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Info Pengguna</AlertTitle>
          <AlertDescription>
            Gunakan <b>user</b> untuk nama pengguna dan <b>user</b> untuk kata sandi.
          </AlertDescription>
        </Alert>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Masuk...' : 'Masuk'}
      </Button>
    </form>
  );
}
