import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold font-headline',
        className
      )}
    >
      <Image
        src="https://i.imghippo.com/files/q8273vug.png"
        alt="SD NEGERI JULANG Logo"
        width={32}
        height={32}
        className="h-8 w-8"
      />
      <span>SD NEGERI JULANG</span>
    </Link>
  );
}
