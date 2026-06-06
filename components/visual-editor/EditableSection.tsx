"use client";

import { type ReactNode, type ElementType, useState, useRef, useEffect } from "react";
import { Pencil, X, ArrowUp, ArrowDown, GripVertical } from "lucide-react";
import { useEditMode } from "./EditModeContext";

type Props = {
  sectionId: string;
  label: string;
  children: ReactNode;
  className?: string;
  as?: ElementType;
  style?: React.CSSProperties;
  id?: string;
};

export function EditableSection({ sectionId, label, children, className = "", as: Tag = "div", style, id }: Props) {
  const { isEditMode, activeSection, openSection, closeSection, visualContent } = useEditMode();
  const isActive = activeSection === sectionId;

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isActive) {
      setPosition({ x: 0, y: 0 });
    }
  }, [isActive]);

  if (!isEditMode) return <Tag className={className} style={style} id={id}>{children}</Tag>;

  const defaultOrder = ["hero", "vsl", "testimonials", "videoTestimonials", "screenshots", "wellnessKit", "howItWorks", "team", "cta"];
  const currentOrder = visualContent?.site?.sectionOrder || defaultOrder;
  const currentIndex = currentOrder.indexOf(sectionId);
  const isReorderable = currentIndex !== -1;

  const moveSection = async (direction: -1 | 1) => {
    if (!isReorderable) return;
    const newIndex = currentIndex + direction;
    if (newIndex < 0 || newIndex >= currentOrder.length) return;
    
    const newOrder = [...currentOrder];
    [newOrder[currentIndex], newOrder[newIndex]] = [newOrder[newIndex], newOrder[currentIndex]];
    
    await fetch("/api/admin/visual-content", {
      method: "POST",
      body: JSON.stringify({ path: "site.sectionOrder", value: newOrder }),
      headers: { "Content-Type": "application/json" },
    });
    window.location.reload();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const isAnotherSectionActive = activeSection && !isActive;

  return (
    <Tag
      id={id}
      style={style}
      className={`ve-section ${isActive ? "is-active" : ""} ${className}`}
    >
      {!isAnotherSectionActive && (
        <div 
          className="ve-section-toolbar"
          style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        >
          {isActive && (
            <div 
              className="ve-section-toolbar-grip"
              title="Drag to move toolbar"
              style={{ touchAction: "none" }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <GripVertical className="h-4 w-4" style={{ width: "1rem", height: "1rem" }} />
            </div>
          )}
          <span className="ve-section-badge" style={{ display: isActive ? "none" : "inline-block" }}>
            {label}
          </span>

          <button
            aria-label={isActive ? `Close ${label} editor` : `Edit ${label}`}
            className={`ve-section-action-btn ${isActive ? "is-active" : ""}`}
            onClick={() => (isActive ? closeSection() : openSection(sectionId))}
            type="button"
          >
            {isActive ? (
              <X style={{ width: "1rem", height: "1rem" }} />
            ) : (
              <Pencil style={{ width: "1rem", height: "1rem" }} />
            )}
          </button>

          {isReorderable && !isActive && (
            <>
              <button
                onClick={() => moveSection(-1)}
                disabled={currentIndex === 0}
                className="ve-section-action-btn"
                title="Move Section Up"
              >
                <ArrowUp style={{ width: "1rem", height: "1rem" }} />
              </button>
              <button
                onClick={() => moveSection(1)}
                disabled={currentIndex === currentOrder.length - 1}
                className="ve-section-action-btn"
                title="Move Section Down"
              >
                <ArrowDown style={{ width: "1rem", height: "1rem" }} />
              </button>
            </>
          )}

          {isActive && (
            <span className="ve-section-badge" style={{ display: "inline-block" }}>
              {label}
            </span>
          )}
        </div>
      )}

      {children}
    </Tag>
  );
}
