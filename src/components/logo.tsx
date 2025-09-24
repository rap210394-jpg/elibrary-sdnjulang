import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-4 text-xl font-bold font-headline',
        className
      )}
    >
      <Image
        src="https://i.imghippo.com/files/q8273vug.png"
        alt="SD NEGERI JULANG Logo"
        width={80}
        height={80}
        className="h-20 w-20"
      />
      <span>SD NEGERI JULANG</span>
    </Link>
  );
}
