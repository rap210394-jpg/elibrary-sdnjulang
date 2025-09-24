import type { Book } from './types';
import { slugify } from './utils';

let books: Book[] = [];

export async function getBooks(): Promise<Book[]> {
  // In a real app, you would fetch this from a database
  return Promise.resolve(books);
}

export async function getBookById(id: string): Promise<Book | undefined> {
  return Promise.resolve(books.find((book) => book.id === id));
}

export async function addBook(bookData: Omit<Book, 'id'>): Promise<Book> {
  const newBook: Book = {
    ...bookData,
    id: slugify(bookData.title),
  };
  // In a real app, you would insert this into a database
  books.unshift(newBook);
  return Promise.resolve(newBook);
}

export async function updateBook(id: string, bookData: Omit<Book, 'id'>): Promise<Book | null> {
    const bookIndex = books.findIndex(b => b.id === id);
    if (bookIndex === -1) {
        return null;
    }
    const updatedBook = { ...books[bookIndex], ...bookData };
    books[bookIndex] = updatedBook;
    return Promise.resolve(updatedBook);
}

export async function deleteBook(id: string): Promise<void> {
    books = books.filter(b => b.id !== id);
    return Promise.resolve();
}
