import { Heart, Code2 } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              Built with <Heart className="h-4 w-4 inline text-accent animate-pulse" /> and Angular
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © 2024 Alex Johnson. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
