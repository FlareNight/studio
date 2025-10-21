'use server';

/**
 * @fileOverview Generates a poem inspired by an image.
 *
 * - generatePoemFromImage - A function that generates a poem from an image.
 * - GeneratePoemFromImageInput - The input type for the generatePoemFromImage function.
 * - GeneratePoemFromImageOutput - The return type for the generatePoemFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePoemFromImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
  poemStyle: z.string().optional().describe('The desired style or mood for the poem (e.g., happy, sad, futuristic).'),
  language: z.string().optional().describe('The desired language for the poem (e.g., English, Spanish, French).')
});

export type GeneratePoemFromImageInput = z.infer<
  typeof GeneratePoemFromImageInputSchema
>;

const GeneratePoemFromImageOutputSchema = z.object({
  poem: z.string().describe('A poem inspired by the image.'),
});

export type GeneratePoemFromImageOutput = z.infer<
  typeof GeneratePoemFromImageOutputSchema
>;

export async function generatePoemFromImage(
  input: GeneratePoemFromImageInput
): Promise<GeneratePoemFromImageOutput> {
  return generatePoemFromImageFlow(input);
}

const poemPrompt = ai.definePrompt({
  name: 'poemPrompt',
  input: {schema: GeneratePoemFromImageInputSchema},
  output: {schema: GeneratePoemFromImageOutputSchema},
  prompt: `You are a poet laureate, skilled in crafting evocative poems.

  Compose a poem inspired by the visual elements of the following image.  Focus on imagery, mood, and themes suggested by the image.
  {{#if poemStyle}}
  The user has requested the poem be in the following style: {{{poemStyle}}}. Please adhere to this style.
  {{/if}}
  {{#if language}}
  The user has requested the poem be in the following language: {{{language}}}. Please write the poem in this language.
  {{/if}}

  Image: {{media url=imageDataUri}}
  `,
});

const generatePoemFromImageFlow = ai.defineFlow(
  {
    name: 'generatePoemFromImageFlow',
    inputSchema: GeneratePoemFromImageInputSchema,
    outputSchema: GeneratePoemFromImageOutputSchema,
  },
  async input => {
    const {output} = await poemPrompt(input);
    return output!;
  }
);
