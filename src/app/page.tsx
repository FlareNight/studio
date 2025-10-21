"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { generatePoemAction, refinePoemAction } from "@/lib/actions";

import { Header } from "@/components/photopoem/header";
import { ImageUploader } from "@/components/photopoem/image-uploader";
import { PoemDisplay } from "@/components/photopoem/poem-display";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wand2, Type, Languages } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PhotoPoemPage() {
  const [imageDataUri, setImageDataUri] = useState<string | null>(
    PlaceHolderImages[0]?.imageUrl || null
  );
  const [poem, setPoem] = useState<string>("");
  const [poemStyle, setPoemStyle] = useState<string>("");
  const [language, setLanguage] = useState<string>("");
  const [isLoadingPoem, setIsLoadingPoem] = useState(false);
  const [isRefiningPoem, setIsRefiningPoem] = useState(false);
  const { toast } = useToast();

  const handleImageSelect = (dataUri: string) => {
    setImageDataUri(dataUri);
    setPoem("");
  };

  const handleGeneratePoem = async () => {
    if (!imageDataUri) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please upload an image first.",
      });
      return;
    }

    setIsLoadingPoem(true);
    setPoem("");

    try {
      const result = await generatePoemAction(imageDataUri, poemStyle, language);
      if (result?.poem) {
        setPoem(result.poem);
      } else if (result?.error) {
        throw new Error(result.error);
      } else {
        throw new Error("An unexpected error occurred while generating the poem.");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description:
          error.message || "There was an error generating the poem. Please try again.",
      });
      console.error(error);
    } finally {
      setIsLoadingPoem(false);
    }
  };

  const handleRefinePoem = async (refinementPrompt: string) => {
    if (!poem) return;
    setIsRefiningPoem(true);
    try {
      const result = await refinePoemAction(poem, refinementPrompt);
      if (result?.revisedPoem) {
        setPoem(result.revisedPoem);
      } else if (result?.error) {
        throw new Error(result.error);
      } else {
        throw new Error("An unexpected error occurred while refining the poem.");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Refinement Failed",
        description:
          error.message || "There was an error refining the poem. Please try again.",
      });
      console.error(error);
    } finally {
      setIsRefiningPoem(false);
    }
  };

  const handlePoemChange = (newPoem: string) => {
    setPoem(newPoem);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-8">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col gap-6">
            <h2 className="font-headline text-2xl md:text-3xl text-foreground/90">
              1. Choose Your Muse
            </h2>
            <ImageUploader onImageUpload={handleImageSelect} />
            
            <Card className="bg-card/80">
              <CardContent className="p-4 md:p-6">
                {imageDataUri ? (
                  <div className="relative aspect-[3/2] w-full rounded-md overflow-hidden ring-1 ring-border">
                    <Image
                      src={imageDataUri}
                      alt="Uploaded inspiration"
                      fill
                      className="object-cover"
                      data-ai-hint="forest path"
                    />
                  </div>
                ) : (
                  <div className="aspect-[3/2] w-full rounded-md bg-muted flex items-center justify-center">
                    <p className="text-muted-foreground">Image preview</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="poem-style" className="flex items-center gap-2 text-sm font-medium">
                  <Type className="h-4 w-4" />
                  Poem Style (Optional)
                </Label>
                <Input 
                  id="poem-style"
                  placeholder="e.g., happy, haiku..."
                  value={poemStyle}
                  onChange={(e) => setPoemStyle(e.target.value)}
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="language" className="flex items-center gap-2 text-sm font-medium">
                  <Languages className="h-4 w-4" />
                  Language (Optional)
                </Label>
                <Input 
                  id="language"
                  placeholder="e.g., Spanish, French..."
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-background"
                />
              </div>
            </div>

            <Button
              onClick={handleGeneratePoem}
              disabled={!imageDataUri || isLoadingPoem}
              size="lg"
              className="w-full text-lg"
            >
              <Wand2 className="mr-2 h-5 w-5" />
              {isLoadingPoem ? "Generating..." : "Generate Poem"}
            </Button>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="font-headline text-2xl md:text-3xl text-foreground/90">
              2. Craft Your Verse
            </h2>
            <PoemDisplay
              poem={poem}
              onPoemChange={handlePoemChange}
              onRefine={handleRefinePoem}
              isLoading={isLoadingPoem}
              isRefining={isRefiningPoem}
            />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-sm text-muted-foreground">
        <p>Made By Flare</p>
      </footer>
    </div>
  );
}
