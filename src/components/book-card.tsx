import Image from 'next/image';
import Link from 'next/link';
import type { Book } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

interface BookCardProps {
  book: Book;
  isUserView?: boolean;
}

export default function BookCard({ book, isUserView = false }: BookCardProps) {
  const cardContent = (
    <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary">
      <CardHeader className="p-0">
        <div className="aspect-[2/3] relative w-full">
          <Image
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            fill
            className="object-cover"
            data-ai-hint={book.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <Badge variant="secondary" className="mb-2 w-fit">{book.category}</Badge>
        <CardTitle className="text-lg font-bold font-headline leading-tight mb-1">{book.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{book.author}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 mt-auto flex justify-between items-center">
        <span className="text-xs text-muted-foreground">{book.year}</span>
        {isUserView && (
           <div className="flex items-center text-sm text-primary/80">
             Read/Download <ExternalLink className="ml-2 h-4 w-4" />
           </div>
        )}
      </CardFooter>
    </Card>
  );

  if (isUserView) {
    return (
      <Link href={book.url} target="_blank" rel="noopener noreferrer" className="block h-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
