"use client";

import { Eye, LogOut, Settings, Download, Upload, ListOrdered, X, ArrowUp, ArrowDown } from "lucide-react";
import { useEditMode } from "./EditModeContext";
import { useState, useRef, useEffect } from "react";

export function EditorToolbar() {
  const { isEditMode, activeSection, visualContent } = useEditMode();
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [showSectionManager, setShowSectionManager] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isEditMode) return null;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/";
  }

  async function handleExport() {
    setIsExporting(true);
    try {
      const res = await fetch("/api/admin/export");
      if (!res.ok) throw new Error("Export failed");
      
      const blob = await res.blob();
      const contentDisposition = res.headers.get("Content-Disposition");
      let filename = "aditi-wellness-export.zip";
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match && match[1]) filename = match[1];
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (err) {
      alert("Failed to export.");
    }
    setIsExporting(false);
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/import", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Import failed");
      }
      alert("Import successful! Reloading...");
      window.location.reload();
    } catch (err: any) {
      alert(`Failed to import: ${err.message}`);
    }
    setIsImporting(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const defaultOrder = ["hero", "vsl", "testimonials", "videoTestimonials", "screenshots", "wellnessKit", "howItWorks", "team", "cta"];
  const [currentOrder, setCurrentOrder] = useState<string[]>(defaultOrder);
  
  useEffect(() => {
    if (visualContent?.site?.sectionOrder) {
      setCurrentOrder(visualContent.site.sectionOrder);
    }
  }, [visualContent]);

  const moveSection = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= currentOrder.length) return;
    
    const newOrder = [...currentOrder];
    [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]];
    setCurrentOrder(newOrder);
  };

  const saveSectionOrder = async () => {
    await fetch("/api/admin/visual-content", {
      method: "POST",
      body: JSON.stringify({ path: "site.sectionOrder", value: currentOrder }),
      headers: { "Content-Type": "application/json" },
    });
    window.location.reload();
  };

  const btnStyle = (color: string, bg: string) => ({
    display: "flex", alignItems: "center", justifyContent: "center", gap: "0.375rem",
    borderRadius: "9999px", background: bg, color: color,
    padding: "0.5rem 0.75rem", fontSize: "0.75rem", fontWeight: 700,
    transition: "all 0.2s", cursor: "pointer", border: "none"
  });

  return (
    <>
      <div style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 150,
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        background: "rgba(2,6,23,0.95)",
        padding: "0.75rem 1.25rem",
        borderRadius: "9999px",
        border: "1px solid rgba(255,255,255,0.2)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        fontFamily: "system-ui, sans-serif"
      }}>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ position: "relative", display: "flex", height: "0.625rem", width: "0.625rem" }}>
            <span style={{ position: "absolute", height: "100%", width: "100%", borderRadius: "9999px", background: "#60a5fa", animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite" }} />
            <span style={{ position: "relative", display: "inline-flex", height: "0.625rem", width: "0.625rem", borderRadius: "9999px", background: "#3b82f6" }} />
          </span>
          <span style={{ fontSize: "0.75rem", fontWeight: 900, color: "white", whiteSpace: "nowrap" }}>
            {activeSection ? (
              <span>Editing <span style={{ textTransform: "capitalize", color: "#60a5fa" }}>{activeSection}</span></span>
            ) : (
              <span style={{ color: "#cbd5e1" }}>Edit Mode <span style={{ display: "none" }}>— tap ✏️ on any section</span></span>
            )}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
          <button
            onClick={() => setShowSectionManager(true)}
            style={btnStyle("#93c5fd", "rgba(59,130,246,0.2)")}
            title="Reorder Sections"
          >
            <ListOrdered size={14} />
            <span>Sections</span>
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            style={{ ...btnStyle("#6ee7b7", "rgba(16,185,129,0.2)"), opacity: isExporting ? 0.5 : 1 }}
            title="Export State as ZIP"
          >
            <Download size={14} />
            <span>{isExporting ? "..." : "Export"}</span>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
            style={{ ...btnStyle("#fcd34d", "rgba(245,158,11,0.2)"), opacity: isImporting ? 0.5 : 1 }}
            title="Import State from ZIP"
          >
            <Upload size={14} />
            <span>{isImporting ? "..." : "Import"}</span>
          </button>
          <input type="file" accept=".zip" style={{ display: "none" }} ref={fileInputRef} onChange={handleImport} />

          <a
            aria-label="JSON Panel"
            style={{ ...btnStyle("#cbd5e1", "rgba(255,255,255,0.1)"), textDecoration: "none" }}
            href="/secret-admin-portal"
          >
            <Settings size={14} />
            <span>JSON</span>
          </a>

          <a
            aria-label="Preview site"
            style={{ ...btnStyle("white", "rgba(255,255,255,0.1)"), textDecoration: "none" }}
            href="/"
            target="_blank"
          >
            <Eye size={14} />
            <span>Preview</span>
          </a>

          <button
            aria-label="Exit edit mode"
            style={btnStyle("#fca5a5", "rgba(239,68,68,0.2)")}
            onClick={logout}
          >
            <LogOut size={14} />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {showSectionManager && (
        <div className="ve-modal-backdrop" onClick={() => { setShowSectionManager(false); setCurrentOrder(visualContent?.site?.sectionOrder || defaultOrder); }}>
          <div className="ve-modal" style={{ maxWidth: '28rem' }} onClick={(e) => e.stopPropagation()}>
            <div className="ve-modal-header">
              <h3 className="ve-modal-title">Reorder Sections</h3>
              <button 
                onClick={() => { setShowSectionManager(false); setCurrentOrder(visualContent?.site?.sectionOrder || defaultOrder); }}
                className="ve-btn-icon"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="ve-modal-body" style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {currentOrder.map((sectionId, index) => (
                <div key={sectionId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                    {index + 1}. {sectionId.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <button 
                      onClick={() => moveSection(index, -1)}
                      disabled={index === 0}
                      className="ve-btn-icon"
                      style={{ opacity: index === 0 ? 0.3 : 1 }}
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button 
                      onClick={() => moveSection(index, 1)}
                      disabled={index === currentOrder.length - 1}
                      className="ve-btn-icon"
                      style={{ opacity: index === currentOrder.length - 1 ? 0.3 : 1 }}
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => { saveSectionOrder(); setShowSectionManager(false); }}
              className="ve-btn ve-btn-primary"
              style={{ width: '100%', padding: '1rem' }}
            >
              Save Section Order
            </button>
          </div>
        </div>
      )}
    </>
  );
}
