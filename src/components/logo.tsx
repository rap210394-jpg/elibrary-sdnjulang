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
        width={100}
        height={100}
        className="h-24 w-24"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-2xl">eLibrary</span>
        <span className='text-lg'>SD NEGERI JULANG</span>
      </div>
    </Link>
  );
}
