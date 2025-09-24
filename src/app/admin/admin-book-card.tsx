'use client';

import BookCard from '@/components/book-card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreVertical } from 'lucide-react';
import type { Book } from '@/lib/types';
import EditBookDialog from './edit-book-dialog';
import DeleteBookDialog from './delete-book-dialog';

export default function AdminBookCard({ book, onBookDeleted, onBookUpdated }: { book: Book, onBookDeleted: () => void, onBookUpdated: () => void }) {
  return (
    <div className="relative group">
      <BookCard book={book} />
      <div className="absolute top-2 right-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
             <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <EditBookDialog book={book} onBookUpdated={onBookUpdated} />
             </DropdownMenuItem>
             <DropdownMenuSeparator />
             <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="p-0">
                <DeleteBookDialog bookId={book.id} bookTitle={book.title} onBookDeleted={onBookDeleted} />
             </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
