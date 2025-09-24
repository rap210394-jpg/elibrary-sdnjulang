export const bookCategories = ['Pelajaran', 'Cerita', 'Ensiklopedia', 'Komik', 'Buku Digital', 'Buku Video', 'Lainnya'] as const;

export type BookCategory = typeof bookCategories[number];

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  category: BookCategory;
  coverImage: string;
  url: string;
  imageHint: string;
}
