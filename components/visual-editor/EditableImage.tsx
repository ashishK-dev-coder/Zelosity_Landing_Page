"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Camera, Loader2, Check, X, Maximize, Minimize } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useEditMode } from "./EditModeContext";

type Props = Omit<ImageProps, "src" | "alt"> & {
  sectionId?: string;
  field?: string;
  jsonPath?: string;
  path?: string;
  src?: string | null | undefined;
  fallback?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

type UploadStatus = "idle" | "uploading" | "done" | "error";

export function EditableImage({ sectionId, field, jsonPath, path, src, fallback, alt, className = "", fill, width, height, sizes, priority, style }: Props) {
  const actualSectionId = sectionId ?? (path ? path.split(".")[0] : "");
  const { isEditMode, activeSection, applyPatch, visualContent } = useEditMode();
  const isActive = activeSection === actualSectionId;

  const fitPath = path ? (path.endsWith("Url") ? path.replace("Url", "Fit") : `${path}Fit`) : undefined;
  
  function getNestedValue(obj: any, pathStr: string) {
    if (!obj || !pathStr) return undefined;
    const parts = pathStr.split(/[\.\[\]]+/).filter(Boolean);
    let current = obj;
    for (const part of parts) {
      if (current === undefined || current === null) return undefined;
      current = current[part];
    }
    return current;
  }

  const savedFit = fitPath ? getNestedValue(visualContent, fitPath) : undefined;
  const defaultFit = className.includes("object-contain") ? "contain" : "cover";
  const currentFit = savedFit === "contain" ? "contain" : (savedFit === "cover" ? "cover" : defaultFit);
  const fitStyle = { objectFit: currentFit as any };
  const mergedStyle = { ...style, ...fitStyle };

  const [currentSrc, setCurrentSrc] = useState(src ?? fallback);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mounted, setMounted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setCurrentSrc(src ?? fallback); }, [src, fallback]);

  if (!isEditMode || !isActive) {
    return currentSrc ? (
      <Image alt={alt} className={className} src={currentSrc} fill={fill} width={fill ? undefined : width} height={fill ? undefined : height} sizes={sizes} priority={priority} style={mergedStyle} />
    ) : null;
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setStatus("idle");
    setErrorMsg("");
  }

  async function upload() {
    if (!selectedFile) return;
    setStatus("uploading");
    setErrorMsg("");
    try {
      const formData = new FormData();
      formData.set("file", selectedFile);
      formData.set("sectionType", actualSectionId);
      if (field) formData.set("field", field);
      if (jsonPath || path) formData.set("jsonPath", jsonPath ?? path!);

      const res = await fetch("/api/admin/upload-image", { method: "POST", body: formData });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.message || "Upload failed");

      setCurrentSrc(payload.url);
      applyPatch(jsonPath ?? path ?? `${actualSectionId}.${field}`, payload.url);
      setStatus("done");
      setTimeout(() => { setShowModal(false); setStatus("idle"); setPreview(null); setSelectedFile(null); }, 1000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
    }
  }

  function cancel() { setShowModal(false); setPreview(null); setSelectedFile(null); setStatus("idle"); setErrorMsg(""); }

  return (
    <>
      <div style={{ position: 'relative' }} className={`ve-editable-text ${className}`}>
        {currentSrc ? (
          <Image alt={alt} className={className} src={currentSrc} fill={fill} width={fill ? undefined : width} height={fill ? undefined : height} sizes={sizes} priority={priority} style={mergedStyle} />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(226, 232, 240, 0.5)', borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: 500, color: '#94a3b8', width: width || '100%', height: height || '100%' }}>
            No Logo
          </div>
        )}

        <div style={{ position: 'absolute', right: '0.5rem', top: '0.5rem', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          {fitPath && (
            <button
              aria-label="Toggle Image Fit"
              style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', borderRadius: '9999px', background: 'rgba(30, 41, 59, 0.8)', padding: '0.375rem 0.625rem', fontSize: '0.75rem', fontWeight: 900, color: 'white', border: 'none', cursor: 'pointer', backdropFilter: 'blur(12px)' }}
              onClick={async () => {
                const nextFit = currentFit === "cover" ? "contain" : "cover";
                if (fitPath) applyPatch(fitPath, nextFit);
                await fetch("/api/admin/visual-content", {
                  method: "POST",
                  body: JSON.stringify({ path: fitPath, value: nextFit }),
                  headers: { "Content-Type": "application/json" },
                });
              }}
              type="button"
            >
              {currentFit === "cover" ? <Maximize size={14} /> : <Minimize size={14} />}
              <span>{currentFit === "cover" ? "Cover" : "Contain"}</span>
            </button>
          )}
          <button
            aria-label={`Replace ${alt} image`}
            style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', borderRadius: '9999px', background: '#3b82f6', padding: '0.375rem 0.625rem', fontSize: '0.75rem', fontWeight: 900, color: 'white', border: 'none', cursor: 'pointer' }}
            onClick={() => setShowModal(true)}
            type="button"
          >
            <Camera size={14} />
            <span>Replace</span>
          </button>
        </div>
      </div>

      {showModal && mounted && createPortal(
        <div
          className="ve-modal-backdrop"
          onClick={(e) => { if (e.target === e.currentTarget) cancel(); }}
        >
          <div
            className="ve-modal"
            style={{ maxWidth: '28rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ve-modal-header">
              <div>
                <h3 className="ve-modal-title">Replace Image</h3>
                <p style={{ marginTop: '0.125rem', fontSize: '0.875rem', color: '#94a3b8' }}>
                  Uploading for: <strong style={{ color: 'white' }}>{alt}</strong>
                </p>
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
              <div
                style={{ marginTop: '1rem', display: 'flex', cursor: 'pointer', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '1rem', border: '2px dashed rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', padding: '1.5rem', transition: 'colors 0.2s' }}
                onClick={() => fileInputRef.current?.click()}
              >
                {preview ? (
                  <img alt="Preview" style={{ maxHeight: '12rem', width: '100%', borderRadius: '0.75rem', objectFit: 'contain' }} src={preview} />
                ) : (
                  <>
                    <Camera size={40} style={{ marginBottom: '0.5rem', color: '#94a3b8' }} />
                    <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#cbd5e1' }}>Tap to choose image</p>
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#64748b' }}>PNG, JPG, WEBP · max 5MB</p>
                  </>
                )}
                <input accept="image/*" style={{ display: 'none' }} onChange={onFileChange} ref={fileInputRef} type="file" />
              </div>

              {errorMsg && (
                <p style={{ marginTop: '0.75rem', borderRadius: '0.75rem', background: 'rgba(239, 68, 68, 0.2)', padding: '0.75rem', fontSize: '0.875rem', fontWeight: 700, color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{errorMsg}</p>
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
                disabled={!selectedFile || status === "uploading" || status === "done"}
                onClick={upload}
                type="button"
              >
                {status === "uploading" && <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />}
                {status === "done" && <Check size={16} />}
                {status === "uploading" ? "Uploading…" : status === "done" ? "Saved!" : "Upload & Save"}
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
