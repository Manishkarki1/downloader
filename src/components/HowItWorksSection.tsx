import { Bookmark, FileText, Download, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Bookmark,
    title: "Add Bookmarklet",
    description: "Drag the button above to your browser's bookmarks bar. This works in Chrome, Firefox, Edge, and Safari.",
  },
  {
    icon: FileText,
    title: "Open the PDF",
    description: "Navigate to the view-only PDF on Google Drive. Make sure to scroll through all pages to load them.",
  },
  {
    icon: Download,
    title: "Click & Download",
    description: "Click the bookmarklet in your bookmarks bar. The script will process all pages and download the PDF.",
  },
  {
    icon: CheckCircle,
    title: "Done!",
    description: "Your PDF is now saved to your downloads folder with the original filename.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          How It <span className="text-gradient">Works</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
          Three simple steps to download any view-only PDF from Google Drive
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Step number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <step.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>

              {/* Connector line (except last) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};