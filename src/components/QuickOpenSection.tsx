import { useState } from "react";
import { ExternalLink, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "@/hooks/use-toast";

export const QuickOpenSection = () => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateDriveUrl = (input: string): boolean => {
    const drivePatterns = [
      /^https:\/\/drive\.google\.com\/file\/d\/.+/,
      /^https:\/\/docs\.google\.com\/.*\/d\/.+/,
      /^https:\/\/drive\.google\.com\/open\?id=.+/,
    ];
    return drivePatterns.some((pattern) => pattern.test(input.trim()));
  };

  const handleOpenUrl = () => {
    const trimmedUrl = url.trim();
    
    if (!trimmedUrl) {
      setError("Please enter a URL");
      return;
    }

    if (!validateDriveUrl(trimmedUrl)) {
      setError("Please enter a valid Google Drive URL");
      return;
    }

    setError("");
    window.open(trimmedUrl, "_blank");
    
    toast({
      title: "Page opened in new tab!",
      description: "Now click the bookmarklet in your bookmarks bar to download the PDF.",
      duration: 6000,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleOpenUrl();
    }
  };

  return (
    <section className="py-10 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Quick Open
          </h2>
          <p className="text-muted-foreground">
            Paste your Google Drive PDF URL below, open it, then use the bookmarklet
          </p>
        </div>

        <div className="bg-card/50 border border-border/50 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                type="url"
                placeholder="https://drive.google.com/file/d/..."
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError("");
                }}
                onKeyDown={handleKeyDown}
                className="h-12 bg-background/50 border-border/50 focus:border-primary/50 font-mono text-sm"
              />
              {error && (
                <p className="text-destructive text-sm mt-2 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </p>
              )}
            </div>
            <Button
              onClick={handleOpenUrl}
              className="h-12 px-6 bg-primary hover:bg-primary/90"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Open & Download
            </Button>
          </div>

          <div className="mt-4 p-3 bg-accent/30 rounded-lg border border-accent/20">
            <p className="text-sm text-muted-foreground">
              <span className="text-accent font-medium">Reminder:</span> After the page opens, 
              click the <span className="text-foreground font-medium">PDF Downloader</span> bookmarklet 
              in your bookmarks bar to start the download.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
