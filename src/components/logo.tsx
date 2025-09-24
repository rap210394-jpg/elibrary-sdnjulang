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
        'flex items-center text-xl font-bold font-headline',
        {
          'flex-row gap-4': layout === 'horizontal',
          'flex-col text-center gap-2': layout === 'vertical',
        },
        className
      )}
    >
      <Image
        src="https://i.imghippo.com/files/q8273vug.png"
        alt="SD NEGERI JULANG Logo"
        width={150}
        height={150}
        className={cn('h-24 w-24', layout === 'vertical' && 'h-32 w-32')}
      />
      <div className="flex flex-col leading-tight">
        <span className="text-2xl">eLibrary</span>
        <span className='text-lg'>SD NEGERI JULANG</span>
      </div>
    </Link>
  );
}
