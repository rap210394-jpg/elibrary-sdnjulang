'use server';

/**
 * @fileOverview Automatically determines the category of a book based on its URL content.
 *
 * - autoCategoryFromURL - A function that takes a URL and returns a suggested book category.
 * - AutoCategoryFromURLInput - The input type for the autoCategoryFromURL function (the URL).
 * - AutoCategoryFromURLOutput - The return type for the autoCategoryFromURL function (the suggested category).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoCategoryFromURLInputSchema = z.object({
  url: z.string().url().describe('The URL of the book content.'),
});
export type AutoCategoryFromURLInput = z.infer<typeof AutoCategoryFromURLInputSchema>;

const AutoCategoryFromURLOutputSchema = z.object({
  category: z
    .enum(['Pelajaran', 'Cerita', 'Ensiklopedia', 'Komik', 'Buku Digital', 'Buku Video', 'Lainnya'])
    .describe('The suggested category for the book.'),
});
export type AutoCategoryFromURLOutput = z.infer<typeof AutoCategoryFromURLOutputSchema>;

export async function autoCategoryFromURL(input: AutoCategoryFromURLInput): Promise<AutoCategoryFromURLOutput> {
  return autoCategoryFromURLFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autoCategoryFromURLPrompt',
  input: {schema: AutoCategoryFromURLInputSchema},
  output: {schema: AutoCategoryFromURLOutputSchema},
  prompt: `You are an expert librarian. You will be provided the URL of a book.  Based on the content at this URL, suggest one of the following categories for the book:

Pelajaran
Cerita
Ensiklopedia
Komik
Buku Digital
Buku Video
Lainnya

Just respond with the category.  URL: {{{url}}}`,
});

const autoCategoryFromURLFlow = ai.defineFlow(
  {
    name: 'autoCategoryFromURLFlow',
    inputSchema: AutoCategoryFromURLInputSchema,
    outputSchema: AutoCategoryFromURLOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
