'use server';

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
    if (isNodeError(error) && error.code === 'ENOENT') {
      return [];
    }
    // For other errors, it's better to know what's happening
    console.error('Failed to read books.json:', error);
    return [];
  }
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
    return error instanceof Error;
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

export async function updateBook(id: string, bookData: Partial<Omit<Book, 'id'>>): Promise<Book | null> {
    const books = await readBooksFromFile();
    const bookIndex = books.findIndex(b => b.id === id);
    if (bookIndex === -1) {
        return null;
    }
    // Make sure to merge existing data with new data
    const updatedBook = { ...books[bookIndex], ...bookData, id };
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
        await writeBooksToFile([]);
    }
}

// We only want to run this once on server start, not on every import.
// A simple way is to just let it run. If the file exists, reading is fast.
// If not, it will be created.
initializeData().catch(console.error);