import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, User, ShieldCheck, LogIn } from 'lucide-react';
import Logo from '@/components/logo';
import AppFooter from '@/components/app-footer';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <Button asChild>
          <Link href="/login">Masuk</Link>
        </Button>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-accent/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Selamat Datang di eLibrary SD NEGERI JULANG
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Koleksi buku digital yang dirancang untuk guru dan siswa. Kelola, bagikan, dan akses dunia pengetahuan dengan mudah.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/login">Mulai</Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                 <BookOpen className="w-48 h-48 lg:w-72 lg:h-72 text-primary" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full pt-12 md:pt-24 lg:pt-32 pb-8 md:pb-16 lg:pb-24">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Fitur Utama</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Semua yang Anda Butuhkan untuk Perpustakaan Digital</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  eLibrary kami menyediakan pengalaman yang disesuaikan untuk admin dan pembaca, membuat manajemen dan akses buku menjadi lancar dan efisien.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2">
              <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <ShieldCheck className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="font-headline">Untuk Admin</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Tambahkan buku baru ke koleksi dengan mudah menggunakan formulir sederhana. Unggah sampul, atur kategori, dan sediakan URL langsung untuk membaca dan mengunduh.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <User className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="font-headline">Untuk Pengguna</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Jelajahi perpustakaan digital melalui tampilan grid yang interaktif. Baca dan unduh buku dengan sekali klik, kapan saja, di mana saja.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full pt-8 md:pt-16 lg:pt-24 pb-12 md:pb-24 lg:pb-32 bg-muted/20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Informasi Login</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Coba Sebagai Pengguna</h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                    Gunakan informasi di bawah ini untuk masuk dan menjelajahi perpustakaan digital sebagai pengguna.
                    </p>
                </div>
                <Alert className="max-w-sm text-left">
                  <LogIn className="h-4 w-4" />
                  <AlertTitle>Kredensial Pengguna</AlertTitle>
                  <AlertDescription>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                        <span className="font-semibold">Nama Pengguna:</span>
                        <span className="font-mono bg-muted px-2 py-1 rounded-md">user</span>
                        <span className="font-semibold">Kata Sandi:</span>
                        <span className="font-mono bg-muted px-2 py-1 rounded-md">user</span>
                    </div>
                  </AlertDescription>
                </Alert>
                <Button asChild>
                    <Link href="/login">Masuk Sekarang</Link>
                </Button>
            </div>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
