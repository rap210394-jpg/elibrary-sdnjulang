import { getBooks } from '@/lib/data';
import BookCard from '@/components/book-card';
import AddBookDialog from './add-book-dialog';
import AdminBookCard from './admin-book-card';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const books = await getBooks();

  return (
    <div className="container py-8">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Manage Collection</h1>
        <AddBookDialog />
      </div>

      {books.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {books.map((book) => (
            <AdminBookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">No Books Yet</h2>
            <p className="text-muted-foreground mt-2">Click "Add New Book" to start building your collection.</p>
        </div>
      )}
    </div>
  );
}
