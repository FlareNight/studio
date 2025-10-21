
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PoemSkeleton } from "./poem-skeleton";
import { Copy, PenLine, Sparkles, Download } from "lucide-react";

interface PoemDisplayProps {
  poem: string;
  onPoemChange: (newPoem: string) => void;
  onRefine: (prompt: string) => void;
  isLoading: boolean;
  isRefining: boolean;
}

export function PoemDisplay({
  poem,
  onPoemChange,
  onRefine,
  isLoading,
  isRefining,
}: PoemDisplayProps) {
  const [refinementPrompt, setRefinementPrompt] = useState("");
  const { toast } = useToast();

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (refinementPrompt.trim()) {
      onRefine(refinementPrompt);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(poem);
    toast({
      title: "Copied!",
      description: "The poem has been copied to your clipboard.",
    });
  };

  const handleDownload = () => {
    const blob = new Blob([poem], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poem.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Downloaded!",
      description: "The poem has been saved as poem.txt.",
    });
  };


  if (isLoading) {
    return <PoemSkeleton />;
  }

  if (!poem) {
    return (
      <Card className="flex items-center justify-center min-h-[300px] border-dashed">
        <CardContent className="text-center text-muted-foreground p-6">
          <Sparkles className="mx-auto h-12 w-12 mb-4" />
          <p className="font-semibold">Your poem will appear here.</p>
          <p className="text-sm">Generate a poem from an image to begin.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="min-h-[300px]">
      <CardContent className="p-4 md:p-6 flex flex-col h-full">
        <Textarea
          value={poem}
          onChange={(e) => onPoemChange(e.target.value)}
          placeholder="Your poem..."
          className="flex-1 w-full text-base resize-none bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 min-h-[250px] p-0"
        />
        <div className="mt-4 flex gap-2">
          <Button onClick={handleCopy} variant="ghost" size="sm">
            <Copy className="mr-2 h-4 w-4" />
            Copy Poem
          </Button>
          <Button onClick={handleDownload} variant="ghost" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4 border-t">
        <form onSubmit={handleRefineSubmit} className="w-full space-y-2">
          <div className="flex items-center gap-2">
              <PenLine className="h-5 w-5 text-muted-foreground" />
              <label htmlFor="refine-prompt" className="text-sm font-medium">Refine with AI</label>
          </div>
          <div className="flex gap-2">
            <Input
              id="refine-prompt"
              value={refinementPrompt}
              onChange={(e) => setRefinementPrompt(e.target.value)}
              placeholder="e.g., 'Make it a sonnet' or 'Add more metaphors'"
              className="bg-background"
            />
            <Button type="submit" disabled={isRefining}>
              {isRefining ? "Refining..." : "Refine"}
            </Button>
          </div>
        </form>
      </CardFooter>
    </Card>
  );
}
