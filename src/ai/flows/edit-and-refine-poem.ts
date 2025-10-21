// EditAndRefinePoem flow implementation
'use server';

/**
 * @fileOverview Flow for editing and refining a poem based on user prompts.
 *
 * - editAndRefinePoem - A function that takes the original poem and edits it based on the prompt.
 * - EditAndRefinePoemInput - The input type for the editAndRefinePoem function.
 * - EditAndRefinePoemOutput - The return type for the editAndRefinePoem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EditAndRefinePoemInputSchema = z.object({
  originalPoem: z.string().describe('The original poem generated from the image.'),
  refinementPrompt: z.string().describe('A prompt from the user describing how to edit the poem.'),
});

export type EditAndRefinePoemInput = z.infer<typeof EditAndRefinePoemInputSchema>;

const EditAndRefinePoemOutputSchema = z.object({
  revisedPoem: z.string().describe('The revised poem based on the refinement prompt.'),
});

export type EditAndRefinePoemOutput = z.infer<typeof EditAndRefinePoemOutputSchema>;

export async function editAndRefinePoem(input: EditAndRefinePoemInput): Promise<EditAndRefinePoemOutput> {
  return editAndRefinePoemFlow(input);
}

const editAndRefinePoemPrompt = ai.definePrompt({
  name: 'editAndRefinePoemPrompt',
  input: {schema: EditAndRefinePoemInputSchema},
  output: {schema: EditAndRefinePoemOutputSchema},
  prompt: `You are a helpful AI assistant designed to help the user refine a poem.

  The user will provide you with the original poem, and a refinement prompt.
  Your job is to revise the poem based on the refinement prompt, keeping the overall structure and theme of the poem intact unless instructed otherwise.

  Original Poem: {{{originalPoem}}}
  Refinement Prompt: {{{refinementPrompt}}}
  Revised Poem: `,
});

const editAndRefinePoemFlow = ai.defineFlow(
  {
    name: 'editAndRefinePoemFlow',
    inputSchema: EditAndRefinePoemInputSchema,
    outputSchema: EditAndRefinePoemOutputSchema,
  },
  async input => {
    const {output} = await editAndRefinePoemPrompt(input);
    return {
      revisedPoem: output!.revisedPoem,
    };
  }
);
