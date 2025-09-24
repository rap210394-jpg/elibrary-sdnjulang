import { getBooks } from '@/lib/data';
import BookCard from '@/components/book-card';
import { BookOpenCheck } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function UserPage() {
  const books = await getBooks();

  return (
    <div className="container py-8">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Explore the Library</h1>
      </div>

      {books.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {books.map((book) => (
            <BookCard key={book.id} book={book} isUserView={true} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-dashed rounded-lg bg-muted/50">
            <div className="flex justify-center mb-4">
                <BookOpenCheck className="h-16 w-16 text-muted-foreground" strokeWidth={1}/>
            </div>
            <h2 className="text-2xl font-semibold font-headline">The Library is Currently Empty</h2>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">Check back later! The admin is working on adding new and exciting books to the collection.</p>
        </div>
      )}
    </div>
  );
}
