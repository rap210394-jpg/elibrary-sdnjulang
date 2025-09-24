'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addBook, updateBook, deleteBook } from './data';
import { bookCategories } from './types';
import { autoCategoryFromURL } from '@/ai/flows/auto-category-from-url';
import { generateBookCover } from '@/ai/flows/auto-generate-book-cover';
import { slugify } from './utils';

const BookSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  author: z.string().min(3, 'Author must be at least 3 characters'),
  year: z.coerce.number().int().min(1000, 'Invalid year').max(new Date().getFullYear(), 'Year cannot be in the future'),
  category: z.enum(bookCategories),
  url: z.string().url('Please enter a valid URL'),
  coverImage: z.string().min(1, 'Please provide a cover image by uploading or generating one.'),
  imageHint: z.string().optional().default('book cover'),
});

export type FormState = {
  message: string;
  errors?: Record<string, string[] | undefined>;
  success: boolean;
};

export async function createBookAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = BookSchema.safeParse({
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
      message: 'Validation failed. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }
  
  try {
    await addBook(validatedFields.data);
    revalidatePath('/admin');
    revalidatePath('/user');
    return { message: 'Book added successfully!', success: true };
  } catch (error) {
    return { message: 'Failed to add book. Please try again.', success: false };
  }
}

export async function updateBookAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = BookSchema.safeParse({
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
      message: 'Validation failed. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  if (!validatedFields.data.id) {
    return { message: 'Book ID is missing.', success: false };
  }
  
  try {
    await updateBook(validatedFields.data.id, validatedFields.data);
    revalidatePath('/admin');
    revalidatePath('/user');
    return { message: 'Book updated successfully!', success: true };
  } catch (error) {
    return { message: 'Failed to update book. Please try again.', success: false };
  }
}

export async function deleteBookAction(id: string) {
    if (!id) {
        return { error: 'Book ID is missing.' };
    }
    try {
        await deleteBook(id);
        revalidatePath('/admin');
        revalidatePath('/user');
        return { message: 'Book deleted successfully.' };
    } catch (error) {
        return { error: 'Failed to delete book.' };
    }
}


export async function getCategoryFromUrlAction(url: string) {
  if (!url || !url.startsWith('http')) {
    return { error: 'Please enter a valid URL.' };
  }
  try {
    const result = await autoCategoryFromURL({ url });
    return { category: result.category };
  } catch (e) {
    return { error: 'Could not determine category from URL.' };
  }
}

export async function generateCoverAction(title: string, author: string) {
    if (!title || !author) {
        return { error: 'Please provide a title and author.' };
    }
  try {
    const result = await generateBookCover({ title, author });
    return { coverImageDataUri: result.coverImageDataUri };
  } catch (e) {
    return { error: 'Failed to generate book cover.' };
  }
}
