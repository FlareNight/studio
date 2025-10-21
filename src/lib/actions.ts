
"use server";

import { generatePoemFromImage } from "@/ai/flows/generate-poem-from-image";
import { editAndRefinePoem } from "@/ai/flows/edit-and-refine-poem";

export async function generatePoemAction(imageDataUri: string) {
  try {
    const result = await generatePoemFromImage({ imageDataUri });
    return result;
  } catch (error) {
    console.error("Error generating poem:", error);
    return { error: "Failed to generate poem." };
  }
}

export async function refinePoemAction(
  originalPoem: string,
  refinementPrompt: string
) {
  try {
    const result = await editAndRefinePoem({ originalPoem, refinementPrompt });
    return result;
  } catch (error) {
    console.error("Error refining poem:", error);
    return { error: "Failed to refine poem." };
  }
}
