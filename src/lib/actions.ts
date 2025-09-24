'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addBook, updateBook, deleteBook, getBooks as getBooksData } from './data';
import { bookCategories } from './types';
import { autoCategoryFromURL } from '@/ai/flows/auto-category-from-url';
import { generateBookCover } from '@/ai/flows/auto-generate-book-cover';
import { slugify } from './utils';

const BookSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3, 'Judul minimal 3 karakter'),
  author: z.string().min(3, 'Penulis minimal 3 karakter'),
  year: z.coerce.number().int().min(1000, 'Tahun tidak valid').max(new Date().getFullYear(), 'Tahun tidak boleh di masa depan'),
  category: z.enum(bookCategories),
  url: z.string().url('Silakan masukkan URL yang valid'),
  coverImage: z.string().min(1, 'Silakan unggah atau buat gambar sampul.'),
  imageHint: z.string().optional().default('sampul buku'),
});

const PartialBookSchema = BookSchema.partial().required({ id: true });


export type FormState = {
  message: string;
  errors?: Record<string, string[] | undefined>;
  success: boolean;
};

export async function createBookAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = BookSchema.omit({id: true}).safeParse({
    title: formData.get('title'),
    author: formData.get('author'),
    year: formData.get('year'),
    category: formData.get('category'),
    url: formData.get('url'),
    coverImage: formData.get('coverImage'),
    imageHint: formData.get('imageHint'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validasi gagal. Silakan periksa inputan Anda.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }
  
  try {
    await addBook(validatedFields.data);
    revalidatePath('/admin');
    revalidatePath('/user');
    return { message: 'Buku berhasil ditambahkan!', success: true };
  } catch (error) {
    console.error(error);
    return { message: 'Gagal menambahkan buku. Silakan coba lagi.', success: false };
  }
}

export async function updateBookAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = PartialBookSchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title'),
    author: formData.get('author'),
    year: formData.get('year'),
    category: formData.get('category'),
    url: formData.get('url'),
    coverImage: formData.get('coverImage'),
    imageHint: formData.get('imageHint'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validasi gagal. Silakan periksa inputan Anda.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { id, ...bookData } = validatedFields.data;
  
  try {
    await updateBook(id, bookData);
    revalidatePath('/admin');
    revalidatePath('/user');
    return { message: 'Buku berhasil diperbarui!', success: true };
  } catch (error) {
    console.error(error);
    return { message: 'Gagal memperbarui buku. Silakan coba lagi.', success: false };
  }
}

export async function deleteBookAction(id: string) {
    if (!id) {
        return { error: 'ID buku tidak ditemukan.' };
    }
    try {
        await deleteBook(id);
        revalidatePath('/admin');
        revalidatePath('/user');
        return { message: 'Buku berhasil dihapus.' };
    } catch (error) {
        console.error(error);
        return { error: 'Gagal menghapus buku.' };
    }
}


export async function getCategoryFromUrlAction(url: string) {
  if (!url || !url.startsWith('http')) {
    return { error: 'Silakan masukkan URL yang valid.' };
  }
  try {
    const result = await autoCategoryFromURL({ url });
    return { category: result.category };
  } catch (e) {
    console.error(e);
    return { error: 'Tidak dapat menentukan kategori dari URL.' };
  }
}

export async function generateCoverAction(title: string, author: string) {
    if (!title || !author) {
        return { error: 'Silakan berikan judul dan penulis.' };
    }
  try {
    const result = await generateBookCover({ title, author });
    return { coverImageDataUri: result.coverImageDataUri };
  } catch (e) {
    console.error(e);
    return { error: 'Gagal membuat sampul buku.' };
  }
}

export async function getBooksAction() {
  try {
    const books = await getBooksData();
    return { books };
  } catch (error) {
    console.error(error);
    return { error: 'Gagal mengambil data buku.' };
  }
}
