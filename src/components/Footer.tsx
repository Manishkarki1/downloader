import { Github, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span>for frustrated students everywhere</span>
        </div>

        <div className="flex items-center gap-6">
     
          <span className="text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} PDF Downloader
          </span>
        </div>
      </div>
    </footer>
  );
};