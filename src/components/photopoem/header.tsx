import { Feather } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="py-4 px-4 md:px-8 border-b border-border/40">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Feather className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-2xl md:text-3xl tracking-wide text-foreground">
            PhotoPoem
          </h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
