import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({
  className,
  layout = 'horizontal',
}: {
  className?: string;
  layout?: 'horizontal' | 'vertical';
}) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-4 text-xl font-bold font-headline',
        {
          'flex-row': layout === 'horizontal',
          'flex-col text-center': layout === 'vertical',
        },
        className
      )}
    >
      <Image
        src="https://i.imghippo.com/files/q8273vug.png"
        alt="SD NEGERI JULANG Logo"
        width={160}
        height={160}
        className="h-40 w-40"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-3xl">eLibrary</span>
        <span>SD NEGERI JULANG</span>
      </div>
    </Link>
  );
}
