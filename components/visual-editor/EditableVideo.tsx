"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Check, Loader2, X } from "lucide-react";
import { useEditMode } from "./EditModeContext";

type SaveTarget =
  | { type: "db"; sectionId: string; field: string }
  | { type: "json"; path: string };

type Props = {
  sectionId: string;
  save: SaveTarget;
  embedUrl: string;
  title: string;
  children: React.ReactNode;
  label?: string;
};

type Status = "idle" | "saving" | "saved" | "error";

function getVideoId(url: string) {
  return url.split("/embed/")[1]?.split("?")[0] ?? "";
}

function toEmbedUrl(raw: string): string {
  if (raw.includes("/embed/")) return raw;
  const short = raw.match(/youtu\.be\/([^?&]+)/);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;
  const watch = raw.match(/[?&]v=([^&]+)/);
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
  return raw;
}

export function EditableVideo({ sectionId, save, embedUrl, title, children, label }: Props) {
  const { isEditMode, activeSection, applyPatch } = useEditMode();
  const isActive = activeSection === sectionId;

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(embedUrl);
  const [status, setStatus] = useState<Status>("idle");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!isEditMode || !isActive) return <>{children}</>;

  async function persist() {
    const normalized = toEmbedUrl(draft.trim());
    setStatus("saving");
    try {
      let ok = false;
      if (save.type === "db") {
        const res = await fetch("/api/admin/update-field", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sectionType: save.sectionId, field: save.field, value: normalized }),
        });
        ok = res.ok;
      } else {
        const res = await fetch("/api/admin/visual-content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: save.path, value: normalized }),
        });
        ok = res.ok;
      }
      if (!ok) throw new Error("Save failed");
      applyPatch(save.type === "db" ? `${save.sectionId}.${save.field}` : save.path, normalized);
      setStatus("saved");
      setTimeout(() => { setStatus("idle"); setOpen(false); }, 900);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }

  function cancel() { setDraft(embedUrl); setOpen(false); setStatus("idle"); }

  const previewId = getVideoId(toEmbedUrl(draft));

  return (
    <>
      <div style={{ position: 'relative' }}>
        {children}

        <button
          aria-label={`Edit video: ${title}`}
          style={{ position: 'absolute', right: '0.5rem', top: '0.5rem', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.25rem', borderRadius: '9999px', background: '#3b82f6', padding: '0.375rem 0.625rem', fontSize: '0.75rem', fontWeight: 900, color: 'white', border: 'none', cursor: 'pointer' }}
          onClick={() => setOpen(true)}
          type="button"
        >
          <span>▶ Change</span>
        </button>
      </div>

      {open && mounted && createPortal(
        <div
          className="ve-modal-backdrop"
          onClick={(e) => { if (e.target === e.currentTarget) cancel(); }}
        >
          <div
            className="ve-modal"
            style={{ maxWidth: '32rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ve-modal-header">
              <div>
                <p className="ve-label" style={{ color: '#ef4444', marginBottom: 0 }}>Edit YouTube Video</p>
                {label && <p className="ve-modal-title" style={{ fontSize: '1rem', marginTop: '0.25rem' }}>{label}</p>}
              </div>
              <button
                className="ve-btn-icon"
                onClick={cancel}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ve-modal-body">
              <label className="ve-label" style={{ color: '#cbd5e1' }}>
                YouTube URL or Embed URL
              </label>
              <input
                autoFocus
                className="ve-input"
                onChange={(e) => setDraft(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                type="url"
                value={draft}
              />
              <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#64748b' }}>
                Paste any YouTube link — watch URL, short URL, or embed URL
              </p>

              {previewId && (
                <div style={{ marginTop: '1rem', overflow: 'hidden', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <img
                    alt="Video preview"
                    style={{ width: '100%', objectFit: 'cover' }}
                    src={`https://i.ytimg.com/vi/${previewId}/hqdefault.jpg`}
                  />
                  <p style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 0.75rem', fontSize: '0.75rem', color: '#94a3b8', margin: 0 }}>
                    Video ID: <strong style={{ color: 'white', fontFamily: 'monospace' }}>{previewId}</strong>
                  </p>
                </div>
              )}

              {status === "error" && (
                <p style={{ marginTop: '0.75rem', borderRadius: '0.75rem', background: 'rgba(239, 68, 68, 0.2)', padding: '0.75rem', fontSize: '0.875rem', fontWeight: 700, color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.3)' }}>Save failed. Try again.</p>
              )}
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
              <button
                className="ve-btn ve-btn-secondary"
                style={{ flex: 1 }}
                onClick={cancel}
                type="button"
              >
                Cancel
              </button>
              <button
                className="ve-btn ve-btn-primary"
                style={{ flex: 1 }}
                disabled={!draft.trim() || status === "saving" || status === "saved"}
                onClick={persist}
                type="button"
              >
                {status === "saving" && <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />}
                {status === "saved" && <Check size={16} />}
                {status === "saving" ? "Saving…" : status === "saved" ? "Saved!" : "Save Video"}
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
