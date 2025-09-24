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
        width={120}
        height={120}
        className="h-28 w-28"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-3xl">eLibrary</span>
        <span>SD NEGERI JULANG</span>
      </div>
    </Link>
  );
}
