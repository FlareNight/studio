
"use server";

import { generatePoemFromImage } from "@/ai/flows/generate-poem-from-image";
import { editAndRefinePoem } from "@/ai/flows/edit-and-refine-poem";

export async function generatePoemAction(imageDataUri: string, poemStyle?: string, language?: string) {
  try {
    const result = await generatePoemFromImage({ imageDataUri, poemStyle, language });
    return result;
  } catch (e: any) {
    console.error("Error in generatePoemAction:", e);
    const message = e.cause?.message || e.message || "An unknown error occurred.";
    return { error: `Failed to generate poem: ${message}` };
  }
}

export async function refinePoemAction(
  originalPoem: string,
  refinementPrompt: string
) {
  try {
    const result = await editAndRefinePoem({ originalPoem, refinementPrompt });
    return result;
  } catch (e: any) {
    console.error("Error in refinePoemAction:", e);
    const message = e.cause?.message || e.message || "An unknown error occurred.";
    return { error: `Failed to refine poem: ${message}` };
  }
}
