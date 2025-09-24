import type { Book } from './types';
import { slugify } from './utils';
import fs from 'fs/promises';
import path from 'path';

// Path to the JSON file
const dataFilePath = path.join(process.cwd(), 'src', 'lib', 'books.json');

// Helper function to read books from the file
async function readBooksFromFile(): Promise<Book[]> {
  try {
    const fileContent = await fs.readFile(dataFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    // If the file doesn't exist or is empty, return an empty array
    return [];
  }
}

// Helper function to write books to the file
async function writeBooksToFile(books: Book[]): Promise<void> {
  await fs.writeFile(dataFilePath, JSON.stringify(books, null, 2), 'utf-8');
}

export async function getBooks(): Promise<Book[]> {
  return await readBooksFromFile();
}

export async function getBookById(id: string): Promise<Book | undefined> {
  const books = await readBooksFromFile();
  return books.find((book) => book.id === id);
}

export async function addBook(bookData: Omit<Book, 'id'>): Promise<Book> {
  const books = await readBooksFromFile();
  const newBook: Book = {
    ...bookData,
    id: slugify(bookData.title) + '-' + Date.now(), // Add timestamp to ensure unique ID
  };
  const newBooks = [newBook, ...books];
  await writeBooksToFile(newBooks);
  return newBook;
}

export async function updateBook(id: string, bookData: Omit<Book, 'id'>): Promise<Book | null> {
    const books = await readBooksFromFile();
    const bookIndex = books.findIndex(b => b.id === id);
    if (bookIndex === -1) {
        return null;
    }
    const updatedBook = { ...books[bookIndex], ...bookData };
    books[bookIndex] = updatedBook;
    await writeBooksToFile(books);
    return updatedBook;
}

export async function deleteBook(id: string): Promise<void> {
    const books = await readBooksFromFile();
    const newBooks = books.filter(b => b.id !== id);
    await writeBooksToFile(newBooks);
}

// Initialize the file with some data if it's empty
async function initializeData() {
    const books = await readBooksFromFile();
    if (books.length === 0) {
        // You can add initial data here if needed in the future
        await writeBooksToFile([]);
    }
}

initializeData();
