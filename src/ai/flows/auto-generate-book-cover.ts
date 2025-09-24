// AutoGenerateBookCover Story: As an admin, I want to be able to auto-generate a cover image for the book based on the title and author, to save time in finding or creating a cover manually.

'use server';

/**
 * @fileOverview A book cover image generation AI agent.
 *
 * - generateBookCover - A function that handles the book cover generation process.
 * - GenerateBookCoverInput - The input type for the generateBookCover function.
 * - GenerateBookCoverOutput - The return type for the generateBookCover function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBookCoverInputSchema = z.object({
  title: z.string().describe('The title of the book.'),
  author: z.string().describe('The author of the book.'),
});
export type GenerateBookCoverInput = z.infer<typeof GenerateBookCoverInputSchema>;

const GenerateBookCoverOutputSchema = z.object({
  coverImageDataUri: z
    .string()
    .describe(
      'The generated book cover image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GenerateBookCoverOutput = z.infer<typeof GenerateBookCoverOutputSchema>;

export async function generateBookCover(input: GenerateBookCoverInput): Promise<GenerateBookCoverOutput> {
  return generateBookCoverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBookCoverPrompt',
  input: {schema: GenerateBookCoverInputSchema},
  output: {schema: GenerateBookCoverOutputSchema},
  prompt: `Generate a book cover image for a book with the following title and author.  Return the image as a data URI.

Title: {{{title}}}
Author: {{{author}}}

The cover should be visually appealing and relevant to the book's title and author. Consider using elements or themes that represent the book's genre or subject matter.

Ensure the data URI includes the correct MIME type and is Base64 encoded. Example format: 'data:image/png;base64,<encoded_data>'
`,
});

const generateBookCoverFlow = ai.defineFlow(
  {
    name: 'generateBookCoverFlow',
    inputSchema: GenerateBookCoverInputSchema,
    outputSchema: GenerateBookCoverOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Create a book cover for a book titled \"${input.title}\" by ${input.author}`,
    });

    return { coverImageDataUri: media.url! };
  }
);
