import { FileDown, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

const BOOKMARKLET_SCRIPT = `javascript:(function(){console.log("Loading script ...");let s=document.createElement("script");s.onload=function(){const{jsPDF:e}=window.jspdf;let t=null,n=document.getElementsByTagName("img"),o=[],a=!0;console.log("Scanning content ...");for(let e=0;e<n.length;e++){let t=n[e];"blob:https://drive.google.com/"===t.src.substring(0,30)&&o.push(t)}console.log(o.length+" content found!"),console.log("Generating PDF file ...");for(let n=0;n<o.length;n++){let s=o[n],r=document.createElement("canvas"),l=r.getContext("2d");r.width=s.naturalWidth,r.height=s.naturalHeight,l.drawImage(s,0,0,s.naturalWidth,s.naturalHeight);let c=r.toDataURL(),i=s.naturalWidth>s.naturalHeight?"l":"p",d=s.naturalWidth,g=s.naturalHeight;a&&(t=new e({orientation:i,unit:"px",format:[d,g]}),a=!1),a||(t.addImage(c,"PNG",0,0,d,g,"","SLOW"),n!==o.length-1&&t.addPage());let u=Math.floor((n+1)/o.length*100);console.log("Processing content "+u+"%")}let r=document.querySelector('meta[itemprop="name"]').content;"pdf"!==r.split(".").pop()&&(r+=".pdf"),console.log("Downloading PDF file ..."),t.save(r,{returnPromise:!0}).then(()=>{document.body.removeChild(s),console.log("PDF downloaded!")})};let r="https://unpkg.com/jspdf@latest/dist/jspdf.umd.min.js",l;window.trustedTypes&&trustedTypes.createPolicy?l=trustedTypes.createPolicy("myPolicy",{createScriptURL:e=>e}).createScriptURL(r):l=r,s.src=l,document.body.appendChild(s)})();`;

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[hsl(200,80%,60%)]/10 rounded-full blur-3xl -z-10" />
      
      {/* Badge */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 animate-float">
       
        <span className="text-sm text-muted-foreground">Download view-only PDFs from Google Drive</span>
      </div>

      {/* Main heading */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center max-w-4xl mb-6">
        <span className="text-foreground">Unlock </span>
        <span className="text-gradient">Any PDF</span>
        <span className="text-foreground"> from Drive</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl text-muted-foreground text-center max-w-2xl mb-12">
        A simple bookmarklet that converts view-only Google Drive PDFs into downloadable files. 
        No account needed. No data collected.
      </p>

      {/* Bookmarklet button */}
      <div className="flex flex-col items-center gap-4 mb-8">
        <p className="text-sm text-muted-foreground">Drag this button to your bookmarks bar:</p>
        <a
          href={BOOKMARKLET_SCRIPT}
          onClick={(e) => e.preventDefault()}
          draggable
          className="inline-flex"
        >
          <Button variant="bookmarklet" size="xl" className="gap-3">
            <FileDown className="w-5 h-5" />
            PDF Downloader
          </Button>
        </a>
        <p className="text-xs text-muted-foreground/70">
          Click and drag to your bookmarks bar
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-sm">How it works</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};