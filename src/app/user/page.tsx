'use client';

import { useState, useMemo, useEffect } from 'react';
import { getBooksAction } from '@/lib/actions';
import BookCard from '@/components/book-card';
import { BookOpenCheck } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { bookCategories, type Book } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function UserPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const { toast } = useToast();

  useEffect(() => {
    async function fetchBooks() {
      const result = await getBooksAction();
      if (result.books) {
        setBooks(result.books);
      } else if(result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
      setLoading(false);
    }
    fetchBooks();
  }, [toast]);

  const filteredBooks = useMemo(() => {
    if (selectedCategory === 'Semua') {
      return books;
    }
    return books.filter(book => book.category === selectedCategory);
  }, [books, selectedCategory]);

  return (
    <div className="container py-8">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Jelajahi Perpustakaan</h1>
        <Select onValueChange={setSelectedCategory} defaultValue="Semua">
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="Saring berdasarkan kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Semua">Semua Kategori</SelectItem>
            {bookCategories.map(cat => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {[...Array(12)].map((_, i) => (
              <div key={i} className="space-y-2">
                  <Skeleton className="aspect-[2/3] w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
              </div>
          ))}
        </div>
      ) : filteredBooks.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} isUserView={true} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-dashed rounded-lg bg-muted/50 col-span-full">
            <div className="flex justify-center mb-4">
                <BookOpenCheck className="h-16 w-16 text-muted-foreground" strokeWidth={1}/>
            </div>
            <h2 className="text-2xl font-semibold font-headline">Tidak Ada Buku yang Ditemukan</h2>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">
              Belum ada buku dalam kategori ini. Coba pilih kategori lain!
            </p>
        </div>
      )}
    </div>
  );
}
