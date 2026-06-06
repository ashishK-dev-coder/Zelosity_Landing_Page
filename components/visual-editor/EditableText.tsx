"use client";

import { useState, useEffect, type ElementType, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Check, Loader2, Pencil, X } from "lucide-react";
import { useEditMode } from "./EditModeContext";

type Props = {
  path: string;
  fallback: string;
  as?: ElementType;
  className?: string;
  multiline?: boolean;
  label?: string;
};

type Status = "idle" | "saving" | "saved" | "error";

function EditModal({
  label, draft, setDraft, multiline, status, onSave, onCancel,
}: {
  label?: string; draft: string; setDraft: (v: string) => void;
  multiline: boolean; status: Status; onSave: () => void; onCancel: () => void;
}) {
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) {
    if (!multiline && e.key === "Enter") { e.preventDefault(); onSave(); }
    if (e.key === "Escape") onCancel();
  }

  return createPortal(
    <div
      className="ve-modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div
        className="ve-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ve-modal-header">
          <div>
            <p className="ve-label" style={{ color: '#3b82f6', marginBottom: 0 }}>Edit Text</p>
            {label && <p className="ve-modal-title" style={{ fontSize: '1rem', marginTop: '0.25rem' }}>{label}</p>}
          </div>
          <button
            className="ve-btn-icon"
            onClick={onCancel}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <div className="ve-modal-body">
          <div className="ve-form-group">
            {multiline ? (
              <textarea
                autoFocus
                className="ve-input ve-textarea"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                rows={Math.max(4, draft.split("\n").length + 1)}
                value={draft}
              />
            ) : (
              <input
                autoFocus
                className="ve-input"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                type="text"
                value={draft}
              />
            )}
            {status === "error" && (
              <p style={{ color: '#ef4444', fontSize: '0.875rem', fontWeight: 700, marginTop: '0.5rem' }}>
                Save failed. Try again.
              </p>
            )}
            <p style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '0.5rem' }}>
              {multiline ? "Tap Save when done" : "Enter to save · Esc to cancel"}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
          <button
            className="ve-btn ve-btn-secondary"
            style={{ flex: 1 }}
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className="ve-btn ve-btn-primary"
            style={{ flex: 1 }}
            disabled={status === "saving" || status === "saved"}
            onClick={onSave}
            type="button"
          >
            {status === "saving" && <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />}
            {status === "saved" && <Check size={16} />}
            {status === "saving" ? "Saving…" : status === "saved" ? "Saved!" : "Save"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function EditableText({
  path, fallback: initialValue, as: Tag = "span",
  className = "", multiline = false, label, isHtml = false,
}: Props & { isHtml?: boolean }) {
  const sectionId = path.split(".")[0];
  const { isEditMode, activeSection, applyPatch } = useEditMode();
  const isActive = activeSection === sectionId;

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(initialValue);
  const [status, setStatus] = useState<Status>("idle");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!isEditMode || !isActive) {
    if (isHtml) return <Tag className={className} dangerouslySetInnerHTML={{ __html: draft }} />;
    return <Tag className={className}>{draft}</Tag>;
  }

  async function persist() {
    if (draft.trim() === initialValue.trim()) { setOpen(false); return; }
    setStatus("saving");
    try {
      const res = await fetch("/api/admin/visual-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, value: draft }),
      });
      if (!res.ok) throw new Error("Save failed");
      applyPatch(path, draft);
      setStatus("saved");
      setTimeout(() => { setStatus("idle"); setOpen(false); }, 900);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }

  function cancel() { setDraft(initialValue); setOpen(false); setStatus("idle"); }

  return (
    <>
      <span
        className="ve-editable-text"
        onClick={() => setOpen(true)}
        title="Tap to edit"
      >
        {isHtml ? (
          <Tag
            className={`${className} ve-editable-text-hover`}
            dangerouslySetInnerHTML={{ __html: draft }}
          />
        ) : (
          <Tag
            className={`${className} ve-editable-text-hover`}
          >
            {draft}
          </Tag>
        )}
        <span className="ve-inline-pencil">
          {status === "saved" ? <Check size={10} /> : <Pencil size={10} />}
        </span>
      </span>

      {open && mounted && (
        <EditModal
          draft={draft}
          label={label}
          multiline={multiline}
          onCancel={cancel}
          onSave={persist}
          setDraft={setDraft}
          status={status}
        />
      )}
    </>
  );
}
