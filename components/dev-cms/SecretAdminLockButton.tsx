"use client";

import { Lock, X } from "lucide-react";
import { useState } from "react";
import { LoginForm } from "@/components/dev-cms/LoginForm";

export function SecretAdminLockButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        aria-label="Open admin login"
        style={{
          position: "fixed",
          bottom: "6rem",
          left: "1rem",
          zIndex: 60,
          display: "inline-flex",
          height: "3rem",
          width: "3rem",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "9999px",
          border: "1px solid rgba(255,255,255,0.2)",
          backgroundColor: "#020617",
          color: "#fcd34d",
          boxShadow: "0 25px 50px -12px rgba(2,6,23,0.3)",
          cursor: "pointer",
          transition: "all 0.3s"
        }}
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <Lock style={{ height: "1.25rem", width: "1.25rem" }} />
      </button>

      {isOpen ? (
        <div style={{
          position: "fixed",
          top: 0, right: 0, bottom: 0, left: 0,
          zIndex: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(2,6,23,0.7)",
          padding: "0 1.25rem",
          backdropFilter: "blur(4px)"
        }}>
          <div style={{ position: "relative", width: "100%", maxWidth: "28rem" }}>
            <button
              aria-label="Close admin login"
              style={{
                position: "absolute",
                right: "-0.75rem",
                top: "-0.75rem",
                zIndex: 10,
                display: "inline-flex",
                height: "2.5rem",
                width: "2.5rem",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "9999px",
                backgroundColor: "white",
                color: "#020617",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                border: "none",
                cursor: "pointer"
              }}
              onClick={() => setIsOpen(false)}
              type="button"
            >
              <X style={{ height: "1.25rem", width: "1.25rem" }} />
            </button>
            <LoginForm />
          </div>
        </div>
      ) : null}
    </>
  );
}
