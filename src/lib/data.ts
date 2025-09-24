import type { Book } from './types';
import { slugify } from './utils';

let books: Book[] = [
  {
    id: 'sains-menyenangkan',
    title: 'Sains Menyenangkan',
    author: 'Prof. Cerdas',
    year: 2021,
    category: 'Pelajaran',
    coverImage: 'https://picsum.photos/seed/sains/400/600',
    url: 'https://example.com/sains-menyenangkan',
    imageHint: 'buku sains'
  },
  {
    id: 'petualangan-di-hutan-ajaib',
    title: 'Petualangan di Hutan Ajaib',
    author: 'Rina Penulis',
    year: 2022,
    category: 'Cerita',
    coverImage: 'https://picsum.photos/seed/hutan/400/600',
    url: 'https://example.com/petualangan-di-hutan-ajaib',
    imageHint: 'cerita petualangan'
  },
  {
    id: 'ensiklopedia-dinosaurus-lengkap',
    title: 'Ensiklopedia Dinosaurus Lengkap',
    author: 'Dr. Fosil',
    year: 2020,
    category: 'Ensiklopedia',
    coverImage: 'https://picsum.photos/seed/dino/400/600',
    url: 'https://example.com/ensiklopedia-dinosaurus-lengkap',
    imageHint: 'ensiklopedia dinosaurus'
  },
  {
    id: 'pahlawan-cilik-melawan-monster',
    title: 'Pahlawan Cilik Melawan Monster',
    author: 'Adi Gambar',
    year: 2023,
    category: 'Komik',
    coverImage: 'https://picsum.photos/seed/hero/400/600',
    url: 'https://example.com/pahlawan-cilik-melawan-monster',
    imageHint: 'komik pahlawan'
  },
  {
    id: 'dasar-dasar-pemrograman-untuk-anak',
    title: 'Dasar-Dasar Pemrograman untuk Anak',
    author: 'Budi Koding',
    year: 2022,
    category: 'Buku Digital',
    coverImage: 'https://picsum.photos/seed/coding/400/600',
    url: 'https://example.com/dasar-dasar-pemrograman-untuk-anak',
    imageHint: 'buku digital'
  },
  {
    id: 'tutorial-membuat-animasi-3d',
    title: 'Tutorial Membuat Animasi 3D',
    author: 'Citra Animator',
    year: 2024,
    category: 'Buku Video',
    coverImage: 'https://picsum.photos/seed/animasi/400/600',
    url: 'https://example.com/tutorial-membuat-animasi-3d',
    imageHint: 'tutorial video'
  },
];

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
