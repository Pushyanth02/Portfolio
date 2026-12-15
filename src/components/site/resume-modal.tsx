"use client";

import { useDialogFocus } from "./use-dialog-focus";

import { useEffect, useState, useCallback, useRef } from "react";
import { ResumeDocument } from "./resume-document";
import { Icon } from "./icons";
import { assetUrl } from "@/lib/utils";
import { toast } from "sonner";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * ResumeModal — the resume viewer.
 *
 * PDF delivery is browser-proof by design:
 *
 * 1. On open, the PDF is fetched once and turned into a Blob URL. Blob
 *    URLs render in iframes and download via anchors in every mainstream
 *    engine (including Edge) because they bypass proxy/gateway rewrites,
 *    MIME sniffing and navigation interception that sometimes break a
 *    direct /file.pdf navigation.
 * 2. If the fetch fails (offline, odd host), the viewer falls back to the
 *    direct URL — and if the iframe still hasn't painted within a grace
 *    window, it auto-switches to the Clean (HTML) view with a toast, so
 *    the resume is always readable.
 * 3. Downloads always go through a programmatic anchor with the `download`
 *    attribute — the one path Edge/Chrome/Firefox/Safari all honour.
 *
 * The backdrop is intentionally NOT backdrop-filtered (see globals.css).
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [activeTab, setActiveTab] = useState<"pdf" | "clean">("pdf");
  const [pdfSrc, setPdfSrc] = useState<string | null>(null);
  const iframeLoadedRef = useRef(false);

  const pdfUrl = assetUrl("/Pushyanth_Reddy_Resume.pdf");

  // Fetch the PDF as a Blob once per open; fall back to the direct URL.
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    let objectUrl: string | null = null;
    iframeLoadedRef.current = false;

    setPdfSrc(null);
    (async () => {
      try {
        const res = await fetch(pdfUrl, { cache: "force-cache" });
        if (!res.ok) throw new Error(`status ${res.status}`);
        const blob = await res.blob();
        if (blob.size < 512) throw new Error("suspiciously small");
        if (cancelled) return;
        objectUrl = URL.createObjectURL(
          blob.type === "application/pdf"
            ? blob
            : new Blob([blob], { type: "application/pdf" }),
        );
        setPdfSrc(objectUrl);
      } catch {
        // Direct URL is still worth a shot in most environments.
        if (!cancelled) setPdfSrc(pdfUrl);
      }
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [isOpen, pdfUrl]);

  // If the iframe never paints, the browser is blocking embedded PDFs —
  // flip to the Clean view so the resume is never a dead end.
  useEffect(() => {
    if (!isOpen || activeTab !== "pdf" || !pdfSrc) return;
    const t = window.setTimeout(() => {
      if (!iframeLoadedRef.current) {
        setActiveTab("clean");
        toast.info("Switched to Clean View", {
          description:
            "This browser blocked the embedded PDF. The clean view always works.",
          duration: 4000,
        });
      }
    }, 3500);
    return () => window.clearTimeout(t);
  }, [isOpen, activeTab, pdfSrc]);

  // Lock background scrolling when modal is active
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Keep focus inside the open viewer and return to the header on close.
  const viewer = useRef<HTMLDivElement>(null);
  useDialogFocus(viewer, isOpen);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    viewer.current?.querySelector<HTMLButtonElement>(".rh-btn-close")?.focus();
    return () => previous?.focus();
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Programmatic anchor download — honoured by Edge, Chrome, Firefox, Safari.
  const handleDownload = useCallback(() => {
    const src = pdfSrc ?? pdfUrl;
    const a = document.createElement("a");
    a.href = src;
    a.download = "Pushyanth_Reddy_Resume.pdf";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast.success("Downloading Resume PDF", {
      description: "Pushyanth_Reddy_Resume.pdf",
      duration: 2500,
    });
  }, [pdfSrc, pdfUrl]);

  // Open in a new tab. Blob URLs open fine everywhere; direct URLs only if
  // the host serves them — try the blob first, direct as fallback.
  const handleOpenTab = useCallback(() => {
    const src = pdfSrc ?? pdfUrl;
    window.open(src, "_blank", "noopener,noreferrer");
  }, [pdfSrc, pdfUrl]);

  if (!isOpen) return null;

  return (
    <>
      {/* ============ INFINITY DRAW-IN CURTAIN ============ */}
      <div className="infinity-slide-overlay" aria-hidden="true">
        <div className="iso-panel iso-top" />
        <div className="iso-panel iso-bottom" />
        <div className="iso-center">
          <svg
            className="iso-inf"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
          >
            <path
              className="iso-inf-path"
              d="M18.2 8c5 0 5 8 0 8-3.8 0-4.9-3.4-6.2-5-1.3-1.6-2.4-5-6.2-5-5 0-5 8 0 8 3.8 0 4.9-3.4 6.2-5 1.3-1.6 2.4-5 6.2-5z"
            />
          </svg>
          <span className="iso-ring" />
        </div>
      </div>
      {/* ============ RESUME MODAL DIALOG ============ */}
      <div
        ref={viewer}
        className="resume-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
      >
        <div className="resume-card">
          {/* Header Bar */}
          <div className="resume-header">
            <div className="rh-left">
              <span className="rh-badge">
                <span className="rh-inf">
                  <Icon name="inf" />
                </span>
                RESUME
              </span>
              <div>
                <h3 id="resume-title" className="rh-name">
                  Vulavala Pushyanth Reddy
                </h3>
                <p className="rh-sub">
                  CS Undergrad · Frontend-focused Software Engineer · Bangalore,
                  India
                </p>
              </div>
            </div>

            {/* View Switcher */}
            <div className="rh-tabs">
              <button
                type="button"
                className={`rh-tab ${activeTab === "pdf" ? "active" : ""}`}
                onClick={() => setActiveTab("pdf")}
              >
                PDF View
              </button>
              <button
                type="button"
                className={`rh-tab ${activeTab === "clean" ? "active" : ""}`}
                onClick={() => setActiveTab("clean")}
              >
                Clean View
              </button>
            </div>

            {/* Header Actions */}
            <div className="rh-actions">
              <button
                type="button"
                onClick={handleOpenTab}
                className="rh-btn rh-btn-ghost"
                title="Open PDF in a new browser tab"
              >
                Open ↗
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="rh-btn rh-btn-primary"
                title="Download PDF"
              >
                Download PDF ⬇
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rh-btn rh-btn-close"
                aria-label="Close resume dialog"
                title="Close (Esc)"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="resume-body">
            {activeTab === "pdf" ? (
              <div className="resume-pdf-frame">
                {pdfSrc ? (
                  <iframe
                    src={pdfSrc}
                    title="Vulavala Pushyanth Reddy Resume PDF"
                    className="pdf-viewer"
                    onLoad={() => {
                      iframeLoadedRef.current = true;
                    }}
                  />
                ) : (
                  <div className="pdf-mobile-fallback">
                    <p>Loading the PDF…</p>
                    <div className="pmf-actions">
                      <button
                        type="button"
                        className="rh-btn rh-btn-primary"
                        onClick={handleDownload}
                      >
                        Download PDF ⬇
                      </button>
                      <button
                        type="button"
                        className="rh-btn rh-btn-ghost"
                        onClick={() => setActiveTab("clean")}
                      >
                        Switch to Clean View
                      </button>
                    </div>
                  </div>
                )}
                <div className="pdf-mobile-fallback">
                  <p>Viewing on a mobile browser?</p>
                  <div className="pmf-actions">
                    <button
                      type="button"
                      className="rh-btn rh-btn-primary"
                      onClick={handleOpenTab}
                    >
                      Open Full PDF ↗
                    </button>
                    <button
                      type="button"
                      className="rh-btn rh-btn-ghost"
                      onClick={() => setActiveTab("clean")}
                    >
                      Switch to Clean View
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="resume-clean-view">
                <ResumeDocument />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
