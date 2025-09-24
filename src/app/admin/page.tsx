'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { getBooksAction } from '@/lib/actions';
import AddBookDialog from './add-book-dialog';
import AdminBookCard from './admin-book-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { bookCategories, type Book } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function AdminPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const { toast } = useToast();

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    const result = await getBooksAction();
    if (result.books) {
      setBooks(result.books);
    } else if (result.error) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    setLoading(false);
  }, [toast]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);


  const filteredBooks = useMemo(() => {
    if (selectedCategory === 'Semua') {
      return books;
    }
    return books.filter(book => book.category === selectedCategory);
  }, [books, selectedCategory]);

  return (
    <div className="container py-8">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Kelola Koleksi</h1>
        <AddBookDialog onBookAdded={fetchBooks} />
      </div>

      <div className="mb-8 flex justify-end">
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
          {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-2">
                  <Skeleton className="h-[250px] w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
              </div>
          ))}
        </div>
      ) : filteredBooks.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filteredBooks.map((book) => (
            <AdminBookCard key={book.id} book={book} onBookDeleted={fetchBooks} onBookUpdated={fetchBooks}/>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">Tidak Ada Buku yang Ditemukan</h2>
            <p className="text-muted-foreground mt-2">Tidak ada buku yang cocok dengan kategori yang dipilih.</p>
        </div>
      )}
    </div>
  );
}
