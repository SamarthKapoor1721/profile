"use client";

import { Download } from "lucide-react";
import SlingButton from "@/components/ui/SlingButton";
import { siteConfig } from "@/lib/site";

function downloadResume() {
  const link = document.createElement("a");
  link.href = siteConfig.resumeUrl;
  link.download = siteConfig.resumeFilename;
  document.body.append(link);
  link.click();
  link.remove();
}

export default function ResumeButton() {
  return (
    <div className="relative z-10 mt-6 flex items-center gap-4 pl-1">
      <SlingButton
        onSend={downloadResume}
        ariaLabel="Download résumé"
        gestureHint="Pull and release, tap, or press Enter or Space to download the PDF."
        size={46}
        armAt={32}
        maxPull={100}
        flight={75}
        particles={9}
        padColor="#e1e0cc"
        iconColor="#101010"
        wellColor="#111111"
        accentColor="#b0be9f"
        bandColor="#858371"
      >
        <Download size={21} strokeWidth={1.7} aria-hidden />
      </SlingButton>
      <div>
        <p className="text-sm font-bold text-foreground">Download résumé</p>
        <p className="mt-1 text-xs text-foreground-muted">Pull and release, or tap</p>
      </div>
    </div>
  );
}
