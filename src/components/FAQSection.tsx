import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is this safe to use?",
    answer:
      "Yes! The script runs entirely in your browser and doesn't send any data anywhere. It simply converts the already-loaded images on the Google Drive page into a PDF file.",
  },
  {
    question: "Why do I need to scroll through all pages first?",
    answer:
      "Google Drive loads PDF pages lazily (only when you scroll to them). The script can only capture pages that have been loaded into your browser, so scrolling ensures all pages are available.",
  },
  {
    question: "Does this work on mobile?",
    answer:
      "Unfortunately, bookmarklets don't work well on mobile browsers. This tool is designed for desktop browsers like Chrome, Firefox, Edge, and Safari.",
  },
  {
    question: "What if the PDF has many pages?",
    answer:
      "The script will process all loaded pages. For very large PDFs, it might take a few seconds. You can watch the progress in the browser console (F12 → Console).",
  },
  {
    question: "Is this legal?",
    answer:
      "This tool is for personal use to download documents you have legitimate access to view. Always respect copyright and the document owner's intentions.",
  },
];

export const FAQSection = () => {
  return (
    <section className="py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Everything you need to know about the PDF downloader
        </p>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-xl px-6 bg-card/50 data-[state=open]:border-primary/50"
            >
              <AccordionTrigger className="text-left hover:no-underline py-5">
                <span className="text-foreground font-medium">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};