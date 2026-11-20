"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { FileText, Download, X, ExternalLink } from "lucide-react";

/**
 * Resume preview + download. The trigger opens an inline PDF viewer (native
 * browser renderer via <iframe>); the modal footer offers a real download
 * and an "open in new tab" escape hatch for browsers that can't embed PDFs.
 */
export default function ResumeButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex items-center gap-2 rounded-[10px_12px_9px_13px] border-2 border-foreground bg-background-elevated px-3.5 py-2 text-sm text-foreground-muted shadow-ink-sm hover:-translate-y-0.5 hover:text-foreground hover:shadow-ink transition-all focus-ring",
          className,
        )}
      >
        <FileText className="h-4 w-4" />
        Resume
      </button>

      <AnimatePresence>{open && <ResumeModal onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

function ResumeModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-3xl max-h-[90vh] flex-col overflow-hidden rounded-2xl glass-strong"
      >
        {/* header */}
        <div className="flex items-center justify-between gap-4 border-b border-border-soft px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-display text-base tracking-wide text-foreground">Resume</h3>
            <p className="truncate text-xs text-foreground-subtle">{siteConfig.name}</p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-lg border border-border-soft p-2 text-foreground-muted hover:text-foreground hover:bg-foreground/[0.06] transition-colors focus-ring"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* body — native PDF viewer */}
        <div className="min-h-0 flex-1 overflow-auto bg-background/60 p-4">
          <iframe
            src={`${siteConfig.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
            title="Resume preview"
            className="h-[75vh] w-full rounded-lg border border-border-soft bg-white"
          />
        </div>

        {/* footer */}
        <div className="flex items-center justify-end gap-3 border-t border-border-soft px-5 py-3">
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-soft px-3.5 py-2 text-sm text-foreground-muted hover:text-foreground hover:border-foreground/20 transition-colors"
          >
            <ExternalLink className="h-4 w-4" /> Open in new tab
          </a>
          <a
            href={siteConfig.resumeUrl}
            download="Samarth-Kapoor-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-primary-500/40 px-3.5 py-2 text-sm text-primary-400 hover:bg-primary-500/10 transition-colors"
          >
            <Download className="h-4 w-4" /> Download PDF
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
